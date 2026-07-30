import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, CheckCircle, XCircle, RefreshCw, AlertCircle, Mail, ArrowRight } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { getMyBusinessStatus } from '../services/api';
import './VerificationPending.css';

const VerificationPending = () => {
  const { user, verificationStatus, updateVerificationStatus } = useContext(AuthContext);
  const navigate = useNavigate();
  const [statusData, setStatusData] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/profile');
      return;
    }
    fetchStatus();
  }, [user]);

  const fetchStatus = async () => {
    setIsRefreshing(true);
    const data = await getMyBusinessStatus();
    if (data) {
      setStatusData(data);
      if (data.verificationStatus) {
        updateVerificationStatus(data.verificationStatus);
      }
      // If approved, redirect to dashboard
      if (data.verificationStatus === 'APPROVED') {
        setTimeout(() => navigate('/business/dashboard'), 1500);
      }
    }
    setIsRefreshing(false);
  };

  const getStatusContent = () => {
    const status = statusData?.verificationStatus || verificationStatus;

    switch (status) {
      case 'PENDING':
        return {
          icon: <Clock size={64} className="status-icon pending-icon" />,
          title: 'Verification In Progress',
          subtitle: 'Your verification request has been submitted successfully. Please wait for admin approval.',
          color: '#fbbf24',
          badge: 'Pending Review',
          badgeClass: 'badge-pending'
        };
      case 'APPROVED':
        return {
          icon: <CheckCircle size={64} className="status-icon approved-icon" />,
          title: 'Congratulations! You\'re Approved!',
          subtitle: 'Your business has been verified. Redirecting to your dashboard...',
          color: '#22c55e',
          badge: 'Approved',
          badgeClass: 'badge-approved'
        };
      case 'REJECTED':
        return {
          icon: <XCircle size={64} className="status-icon rejected-icon" />,
          title: 'Application Rejected',
          subtitle: 'Unfortunately, your business verification was not approved.',
          color: '#ef4444',
          badge: 'Rejected',
          badgeClass: 'badge-rejected'
        };
      default:
        return {
          icon: <AlertCircle size={64} className="status-icon" />,
          title: 'No Application Found',
          subtitle: 'You haven\'t submitted a business registration yet.',
          color: '#94a3b8',
          badge: 'Not Submitted',
          badgeClass: 'badge-none'
        };
    }
  };

  const content = getStatusContent();

  return (
    <section className="vp-section">
      <div className="vp-container glass-panel animate-fade-in">
        {/* Animated background glow */}
        <div className="vp-glow" style={{ '--glow-color': content.color }} />

        {/* Status icon with pulse animation */}
        <div className="vp-icon-wrapper">
          {content.icon}
        </div>

        {/* Status badge */}
        <span className={`vp-badge ${content.badgeClass}`}>
          {content.badge}
        </span>

        {/* Content */}
        <h1 className="vp-title">{content.title}</h1>
        <p className="vp-subtitle">{content.subtitle}</p>

        {/* Business details */}
        {statusData?.businessName && (
          <div className="vp-business-info">
            <strong>{statusData.businessName}</strong>
            <span>{statusData.businessType?.replace(/_/g, ' ')}</span>
          </div>
        )}

        {/* Rejection reason */}
        {statusData?.verificationStatus === 'REJECTED' && statusData?.rejectionReason && (
          <div className="vp-rejection-reason">
            <AlertCircle size={18} />
            <div>
              <strong>Reason for Rejection:</strong>
              <p>{statusData.rejectionReason}</p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="vp-actions">
          <button
            className="vp-btn-refresh"
            onClick={fetchStatus}
            disabled={isRefreshing}
          >
            <RefreshCw size={18} className={isRefreshing ? 'spin' : ''} />
            {isRefreshing ? 'Checking...' : 'Check Status'}
          </button>

          {statusData?.verificationStatus === 'APPROVED' && (
            <button
              className="vp-btn-dashboard"
              onClick={() => navigate('/business/dashboard')}
            >
              Go to Dashboard <ArrowRight size={18} />
            </button>
          )}

          {(!statusData?.hasProfile || statusData?.verificationStatus === 'NO_PROFILE') && (
            <button
              className="vp-btn-dashboard"
              onClick={() => navigate('/business/register')}
            >
              Register Business <ArrowRight size={18} />
            </button>
          )}
        </div>

        {/* Help text */}
        {statusData?.verificationStatus === 'PENDING' && (
          <div className="vp-help">
            <Mail size={16} />
            <span>The verification process typically takes 1-2 business days. For queries, contact <a href="mailto:support@tripwiser.com">support@tripwiser.com</a></span>
          </div>
        )}
      </div>
    </section>
  );
};

export default VerificationPending;
