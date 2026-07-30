import React, { useState, useEffect, useContext } from 'react';
import { Gift, Coins, Tag, CheckCircle, AlertCircle, ShoppingBag, Clock } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { fetchRewardCoupons, redeemRewardCoupon, fetchGamificationProfile } from '../services/api';
import './RewardsStore.css';

const RewardsStore = () => {
  const { user } = useContext(AuthContext);
  const [coupons, setCoupons] = useState([]);
  const [gamProfile, setGamProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [redeemingId, setRedeemingId] = useState(null);
  const [redeemedCoupon, setRedeemedCoupon] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStore();
  }, []);

  const loadStore = async () => {
    setLoading(true);
    const [couponData, profileData] = await Promise.all([
      fetchRewardCoupons(),
      user ? fetchGamificationProfile() : Promise.resolve(null)
    ]);
    setCoupons(couponData);
    if (profileData && profileData.gamification) {
      setGamProfile(profileData.gamification);
    }
    setLoading(false);
  };

  const handleRedeem = async (coupon) => {
    if (!user) {
      setError('Please sign in to redeem travel rewards.');
      return;
    }
    setRedeemingId(coupon.id);
    setError(null);
    setRedeemedCoupon(null);

    try {
      const result = await redeemRewardCoupon(coupon.id);
      setRedeemedCoupon(result);
      // Reload profile to get updated coins
      const updatedProfile = await fetchGamificationProfile();
      if (updatedProfile && updatedProfile.gamification) {
        setGamProfile(updatedProfile.gamification);
      }
    } catch (err) {
      setError(err.message || 'Failed to redeem reward.');
    } finally {
      setRedeemingId(null);
    }
  };

  return (
    <section className="rewards-section">
      <div className="rewards-container">
        {/* Header */}
        <div className="rewards-header">
          <div>
            <h1 className="rewards-title"><Gift size={32} className="title-icon" /> Travel <span className="text-gradient">Rewards Store</span></h1>
            <p className="rewards-subtitle">Redeem your earned Travel Coins for exclusive hotel discounts and dining vouchers.</p>
          </div>

          {gamProfile && (
            <div className="coin-wallet-badge glass-panel">
              <Coins size={24} className="coin-icon" />
              <div>
                <span className="wallet-label">Your Travel Coins</span>
                <strong className="wallet-amount">{gamProfile.coins} Coins</strong>
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="rewards-alert error">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        {redeemedCoupon && (
          <div className="rewards-alert success">
            <CheckCircle size={20} />
            <div>
              <strong>Reward Claimed Successfully!</strong>
              <p>Your Promo Code: <code className="coupon-code-badge">{redeemedCoupon.couponCode}</code> (Saved under your profile)</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="rewards-loading glass-panel">Loading rewards store...</div>
        ) : (
          <div className="rewards-grid">
            {coupons.length === 0 ? (
              <div className="rewards-empty glass-panel">No active rewards available right now. Check back soon!</div>
            ) : (
              coupons.map((coupon) => {
                const canAfford = gamProfile ? gamProfile.coins >= coupon.coinCost : false;
                const isRedeeming = redeemingId === coupon.id;

                return (
                  <div key={coupon.id} className="reward-card glass-panel">
                    <div className="reward-badge-tag">{coupon.category}</div>
                    <div className="reward-discount">
                      {coupon.discountType === 'PERCENTAGE' ? `${coupon.discountAmount}% OFF` : `₹${coupon.discountAmount} OFF`}
                    </div>
                    <h3 className="reward-card-title">{coupon.title}</h3>
                    <p className="reward-card-desc">{coupon.description}</p>

                    <div className="reward-card-footer">
                      <div className="reward-cost">
                        <Coins size={18} className="coin-icon" />
                        <span>{coupon.coinCost} Coins</span>
                      </div>

                      <button
                        className={`btn-redeem ${canAfford ? 'active' : 'disabled'}`}
                        onClick={() => handleRedeem(coupon)}
                        disabled={isRedeeming || (!canAfford && !!user)}
                      >
                        {isRedeeming ? 'Redeeming...' : (canAfford ? 'Redeem Voucher' : 'Not Enough Coins')}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default RewardsStore;
