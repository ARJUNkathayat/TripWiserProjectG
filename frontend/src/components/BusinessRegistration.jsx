import React, { useState, useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2, UtensilsCrossed, Map, Users, Car, TreePalm, Home, MoreHorizontal,
  ArrowRight, ArrowLeft, Upload, X, CheckCircle, AlertCircle, Loader2,
  MapPin, Globe, Clock, DollarSign, FileText, Camera, Shield
} from 'lucide-react';
import { registerBusinessProfile } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './BusinessRegistration.css';

const BUSINESS_TYPES = [
  { value: 'HOTEL', label: 'Hotel', icon: Building2, color: '#60a5fa' },
  { value: 'RESTAURANT', label: 'Restaurant', icon: UtensilsCrossed, color: '#f472b6' },
  { value: 'TRAVEL_AGENCY', label: 'Travel Agency', icon: Map, color: '#34d399' },
  { value: 'TOUR_GUIDE', label: 'Tour Guide', icon: Users, color: '#fbbf24' },
  { value: 'CAR_RENTAL', label: 'Car Rental', icon: Car, color: '#a78bfa' },
  { value: 'RESORT', label: 'Resort', icon: TreePalm, color: '#2dd4bf' },
  { value: 'HOMESTAY', label: 'Homestay', icon: Home, color: '#fb923c' },
  { value: 'OTHER', label: 'Other', icon: MoreHorizontal, color: '#94a3b8' },
];

const STEPS = [
  { label: 'Business Type', icon: Building2 },
  { label: 'Basic Info', icon: FileText },
  { label: 'Details', icon: Globe },
  { label: 'Documents', icon: Upload },
  { label: 'Review', icon: CheckCircle },
];

const BusinessRegistration = () => {
  const { user, updateVerificationStatus, updateBusinessProfileId } = useContext(AuthContext);
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Form data
  const [formData, setFormData] = useState({
    businessType: '',
    businessName: '',
    ownerName: user?.name || '',
    email: user?.email || '',
    phone: '',
    businessAddress: '',
    city: '',
    state: '',
    pincode: '',
    businessDescription: '',
    gstNumber: '',
    businessRegistrationNumber: '',
    licenseNumber: '',
    googleMapsLocation: '',
    website: '',
    openingTime: '',
    closingTime: '',
    categories: '',
    priceRange: '',
  });

  // File refs
  const [files, setFiles] = useState({
    businessLogo: null,
    coverImage: null,
    identityProof: null,
    businessDocuments: [],
  });
  const [filePreviews, setFilePreviews] = useState({
    businessLogo: null,
    coverImage: null,
    identityProof: null,
  });

  const fileInputRefs = {
    businessLogo: useRef(null),
    coverImage: useRef(null),
    identityProof: useRef(null),
    businessDocuments: useRef(null),
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (field, e) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    if (field === 'businessDocuments') {
      const docArray = Array.from(selectedFiles);
      setFiles(prev => ({ ...prev, businessDocuments: [...prev.businessDocuments, ...docArray] }));
    } else {
      const file = selectedFiles[0];
      setFiles(prev => ({ ...prev, [field]: file }));

      // Create preview for images
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setFilePreviews(prev => ({ ...prev, [field]: event.target.result }));
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const removeDocument = (index) => {
    setFiles(prev => ({
      ...prev,
      businessDocuments: prev.businessDocuments.filter((_, i) => i !== index)
    }));
  };

  const removeFile = (field) => {
    setFiles(prev => ({ ...prev, [field]: null }));
    setFilePreviews(prev => ({ ...prev, [field]: null }));
  };

  // Validation per step
  const validateStep = () => {
    switch (currentStep) {
      case 0:
        if (!formData.businessType) { setError('Please select a business type'); return false; }
        break;
      case 1:
        if (!formData.businessName.trim()) { setError('Business name is required'); return false; }
        if (!formData.ownerName.trim()) { setError('Owner name is required'); return false; }
        if (!formData.email.trim()) { setError('Email is required'); return false; }
        if (!formData.phone.trim()) { setError('Phone number is required'); return false; }
        if (!formData.businessAddress.trim()) { setError('Business address is required'); return false; }
        if (!formData.city.trim()) { setError('City is required'); return false; }
        if (!formData.state.trim()) { setError('State is required'); return false; }
        if (!formData.pincode.trim()) { setError('Pincode is required'); return false; }
        break;
      case 2:
        if (!formData.businessDescription.trim()) { setError('Business description is required'); return false; }
        break;
      case 3:
        // Documents are optional but recommended
        break;
    }
    setError(null);
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
    }
  };

  const prevStep = () => {
    setError(null);
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError(null);

    try {
      const submitData = new FormData();

      // Append all text fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value) submitData.append(key, value);
      });

      // Append files
      if (files.businessLogo) submitData.append('businessLogo', files.businessLogo);
      if (files.coverImage) submitData.append('coverImage', files.coverImage);
      if (files.identityProof) submitData.append('identityProof', files.identityProof);
      if (files.businessDocuments.length > 0) {
        files.businessDocuments.forEach(doc => {
          submitData.append('businessDocuments', doc);
        });
      }

      const result = await registerBusinessProfile(submitData);

      if (result && result.id) {
        updateVerificationStatus('PENDING');
        updateBusinessProfileId(result.id);
        navigate('/business/pending');
      }
    } catch (err) {
      setError(err.message || 'Failed to submit business registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <section className="br-section">
        <div className="br-denied glass-panel animate-fade-in">
          <Shield size={48} className="denied-icon" />
          <h2>Authentication Required</h2>
          <p>Please sign in first to register your business.</p>
        </div>
      </section>
    );
  }

  const selectedType = BUSINESS_TYPES.find(t => t.value === formData.businessType);

  return (
    <section className="br-section">
      <div className="br-container animate-fade-in">
        {/* Progress Bar */}
        <div className="br-progress-bar">
          {STEPS.map((step, idx) => {
            const StepIcon = step.icon;
            return (
              <div
                key={idx}
                className={`br-step ${idx <= currentStep ? 'active' : ''} ${idx < currentStep ? 'completed' : ''}`}
              >
                <div className="br-step-circle">
                  {idx < currentStep ? <CheckCircle size={18} /> : <StepIcon size={18} />}
                </div>
                <span className="br-step-label">{step.label}</span>
                {idx < STEPS.length - 1 && <div className="br-step-line" />}
              </div>
            );
          })}
        </div>

        {/* Error display */}
        {error && (
          <div className="br-error">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        {/* Step Content */}
        <div className="br-content glass-panel">

          {/* === STEP 0: Business Type === */}
          {currentStep === 0 && (
            <div className="br-step-content animate-fade-in">
              <h2>What type of business do you have?</h2>
              <p className="br-step-desc">Select the category that best describes your business.</p>
              <div className="br-type-grid">
                {BUSINESS_TYPES.map(type => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.value}
                      className={`br-type-card ${formData.businessType === type.value ? 'selected' : ''}`}
                      onClick={() => setFormData({ ...formData, businessType: type.value })}
                      style={{ '--type-color': type.color }}
                    >
                      <div className="br-type-icon">
                        <Icon size={28} />
                      </div>
                      <span>{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* === STEP 1: Basic Info === */}
          {currentStep === 1 && (
            <div className="br-step-content animate-fade-in">
              <h2>Business Information</h2>
              <p className="br-step-desc">Tell us about your {selectedType?.label || 'business'}.</p>
              <div className="br-form-grid">
                <div className="br-field">
                  <label>Business Name *</label>
                  <input type="text" name="businessName" value={formData.businessName} onChange={handleChange} placeholder="e.g. Grand Palace Hotel" />
                </div>
                <div className="br-field">
                  <label>Owner Name *</label>
                  <input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} placeholder="Full name" />
                </div>
                <div className="br-field">
                  <label>Business Email *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="business@example.com" />
                </div>
                <div className="br-field">
                  <label>Phone Number *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 9876543210" />
                </div>
                <div className="br-field full-width">
                  <label>Business Address *</label>
                  <input type="text" name="businessAddress" value={formData.businessAddress} onChange={handleChange} placeholder="Full street address" />
                </div>
                <div className="br-field">
                  <label>City *</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="e.g. Mumbai" />
                </div>
                <div className="br-field">
                  <label>State *</label>
                  <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="e.g. Maharashtra" />
                </div>
                <div className="br-field">
                  <label>Pincode *</label>
                  <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="e.g. 400001" maxLength={6} />
                </div>
              </div>
            </div>
          )}

          {/* === STEP 2: Business Details === */}
          {currentStep === 2 && (
            <div className="br-step-content animate-fade-in">
              <h2>Business Details</h2>
              <p className="br-step-desc">Additional information about your {selectedType?.label || 'business'}.</p>
              <div className="br-form-grid">
                <div className="br-field full-width">
                  <label>Business Description *</label>
                  <textarea name="businessDescription" value={formData.businessDescription} onChange={handleChange} placeholder="Describe your business, services, and unique offerings..." rows={4} />
                </div>
                <div className="br-field">
                  <label>GST Number <span className="optional">(Optional)</span></label>
                  <input type="text" name="gstNumber" value={formData.gstNumber} onChange={handleChange} placeholder="e.g. 22AAAAA0000A1Z5" />
                </div>
                <div className="br-field">
                  <label>Business Registration No.</label>
                  <input type="text" name="businessRegistrationNumber" value={formData.businessRegistrationNumber} onChange={handleChange} placeholder="Registration number" />
                </div>
                <div className="br-field">
                  <label>License Number <span className="optional">(If applicable)</span></label>
                  <input type="text" name="licenseNumber" value={formData.licenseNumber} onChange={handleChange} placeholder="License number" />
                </div>
                <div className="br-field">
                  <label>Google Maps Link</label>
                  <input type="url" name="googleMapsLocation" value={formData.googleMapsLocation} onChange={handleChange} placeholder="https://maps.google.com/..." />
                </div>
                <div className="br-field">
                  <label>Website <span className="optional">(Optional)</span></label>
                  <input type="url" name="website" value={formData.website} onChange={handleChange} placeholder="https://yourbusiness.com" />
                </div>
                <div className="br-field">
                  <label>Opening Time</label>
                  <input type="time" name="openingTime" value={formData.openingTime} onChange={handleChange} />
                </div>
                <div className="br-field">
                  <label>Closing Time</label>
                  <input type="time" name="closingTime" value={formData.closingTime} onChange={handleChange} />
                </div>
                <div className="br-field">
                  <label>Categories</label>
                  <input type="text" name="categories" value={formData.categories} onChange={handleChange} placeholder="e.g. Luxury, Budget, Family" />
                </div>
                <div className="br-field">
                  <label>Price Range</label>
                  <input type="text" name="priceRange" value={formData.priceRange} onChange={handleChange} placeholder="e.g. ₹2,000 - ₹10,000" />
                </div>
              </div>
            </div>
          )}

          {/* === STEP 3: Documents === */}
          {currentStep === 3 && (
            <div className="br-step-content animate-fade-in">
              <h2>Upload Documents</h2>
              <p className="br-step-desc">Upload your business logo, images, and verification documents.</p>
              <div className="br-upload-grid">
                {/* Business Logo */}
                <div className="br-upload-zone">
                  <label>Business Logo</label>
                  <div
                    className={`br-dropzone ${files.businessLogo ? 'has-file' : ''}`}
                    onClick={() => fileInputRefs.businessLogo.current?.click()}
                  >
                    {filePreviews.businessLogo ? (
                      <div className="br-preview">
                        <img src={filePreviews.businessLogo} alt="Logo preview" />
                        <button className="br-remove-file" onClick={(e) => { e.stopPropagation(); removeFile('businessLogo'); }}>
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Camera size={32} className="br-upload-icon" />
                        <span>Click to upload logo</span>
                        <span className="br-upload-hint">JPG, PNG, WebP (Max 5MB)</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={fileInputRefs.businessLogo} accept="image/*" onChange={(e) => handleFileChange('businessLogo', e)} style={{ display: 'none' }} />
                </div>

                {/* Cover Image */}
                <div className="br-upload-zone">
                  <label>Cover Image</label>
                  <div
                    className={`br-dropzone ${files.coverImage ? 'has-file' : ''}`}
                    onClick={() => fileInputRefs.coverImage.current?.click()}
                  >
                    {filePreviews.coverImage ? (
                      <div className="br-preview">
                        <img src={filePreviews.coverImage} alt="Cover preview" />
                        <button className="br-remove-file" onClick={(e) => { e.stopPropagation(); removeFile('coverImage'); }}>
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Camera size={32} className="br-upload-icon" />
                        <span>Click to upload cover</span>
                        <span className="br-upload-hint">JPG, PNG, WebP (Max 5MB)</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={fileInputRefs.coverImage} accept="image/*" onChange={(e) => handleFileChange('coverImage', e)} style={{ display: 'none' }} />
                </div>

                {/* Identity Proof */}
                <div className="br-upload-zone">
                  <label>Identity Proof</label>
                  <div
                    className={`br-dropzone ${files.identityProof ? 'has-file' : ''}`}
                    onClick={() => fileInputRefs.identityProof.current?.click()}
                  >
                    {filePreviews.identityProof ? (
                      <div className="br-preview">
                        <img src={filePreviews.identityProof} alt="ID preview" />
                        <button className="br-remove-file" onClick={(e) => { e.stopPropagation(); removeFile('identityProof'); }}>
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <FileText size={32} className="br-upload-icon" />
                        <span>Upload ID proof</span>
                        <span className="br-upload-hint">Aadhaar, PAN, Passport (PDF/Image)</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={fileInputRefs.identityProof} accept="image/*,.pdf" onChange={(e) => handleFileChange('identityProof', e)} style={{ display: 'none' }} />
                </div>

                {/* Business Documents */}
                <div className="br-upload-zone full-width">
                  <label>Business Documents</label>
                  <div
                    className="br-dropzone"
                    onClick={() => fileInputRefs.businessDocuments.current?.click()}
                  >
                    <Upload size={32} className="br-upload-icon" />
                    <span>Upload registration/license documents</span>
                    <span className="br-upload-hint">Multiple files allowed (PDF/Image, Max 5MB each)</span>
                  </div>
                  <input type="file" ref={fileInputRefs.businessDocuments} accept="image/*,.pdf" multiple onChange={(e) => handleFileChange('businessDocuments', e)} style={{ display: 'none' }} />
                  {files.businessDocuments.length > 0 && (
                    <div className="br-doc-list">
                      {files.businessDocuments.map((doc, idx) => (
                        <div key={idx} className="br-doc-item">
                          <FileText size={16} />
                          <span>{doc.name}</span>
                          <button onClick={() => removeDocument(idx)}><X size={14} /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* === STEP 4: Review === */}
          {currentStep === 4 && (
            <div className="br-step-content animate-fade-in">
              <h2>Review Your Application</h2>
              <p className="br-step-desc">Please verify all information before submitting.</p>

              <div className="br-review">
                <div className="br-review-section">
                  <h4><Building2 size={18} /> Business Type</h4>
                  <div className="br-review-badge" style={{ color: selectedType?.color }}>
                    {selectedType?.label || formData.businessType}
                  </div>
                </div>

                <div className="br-review-section">
                  <h4><FileText size={18} /> Basic Information</h4>
                  <div className="br-review-grid">
                    <div><span>Business Name</span><strong>{formData.businessName}</strong></div>
                    <div><span>Owner</span><strong>{formData.ownerName}</strong></div>
                    <div><span>Email</span><strong>{formData.email}</strong></div>
                    <div><span>Phone</span><strong>{formData.phone}</strong></div>
                    <div><span>City</span><strong>{formData.city}, {formData.state}</strong></div>
                    <div><span>Pincode</span><strong>{formData.pincode}</strong></div>
                  </div>
                </div>

                <div className="br-review-section">
                  <h4><Globe size={18} /> Business Details</h4>
                  <div className="br-review-grid">
                    {formData.gstNumber && <div><span>GST</span><strong>{formData.gstNumber}</strong></div>}
                    {formData.businessRegistrationNumber && <div><span>Registration No.</span><strong>{formData.businessRegistrationNumber}</strong></div>}
                    {formData.openingTime && <div><span>Hours</span><strong>{formData.openingTime} – {formData.closingTime}</strong></div>}
                    {formData.priceRange && <div><span>Price Range</span><strong>{formData.priceRange}</strong></div>}
                  </div>
                  {formData.businessDescription && (
                    <p className="br-review-desc">{formData.businessDescription}</p>
                  )}
                </div>

                <div className="br-review-section">
                  <h4><Upload size={18} /> Uploaded Documents</h4>
                  <div className="br-review-files">
                    {files.businessLogo && <span>✅ Business Logo</span>}
                    {files.coverImage && <span>✅ Cover Image</span>}
                    {files.identityProof && <span>✅ Identity Proof</span>}
                    {files.businessDocuments.length > 0 && <span>✅ {files.businessDocuments.length} Document(s)</span>}
                    {!files.businessLogo && !files.coverImage && !files.identityProof && files.businessDocuments.length === 0 && (
                      <span className="br-no-files">No documents uploaded</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="br-nav-buttons">
            {currentStep > 0 && (
              <button className="br-btn-back" onClick={prevStep} disabled={isSubmitting}>
                <ArrowLeft size={18} /> Previous
              </button>
            )}
            <div className="br-nav-spacer" />
            {currentStep < STEPS.length - 1 ? (
              <button className="br-btn-next" onClick={nextStep}>
                Next <ArrowRight size={18} />
              </button>
            ) : (
              <button className="br-btn-submit" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <><Loader2 size={18} className="spin" /> Submitting...</>
                ) : (
                  <><CheckCircle size={18} /> Submit Application</>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessRegistration;
