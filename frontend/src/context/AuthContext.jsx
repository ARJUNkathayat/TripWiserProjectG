import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('token') || null;
  });

  const [verificationStatus, setVerificationStatus] = useState(() => {
    return localStorage.getItem('verificationStatus') || null;
  });

  const [businessProfileId, setBusinessProfileId] = useState(() => {
    return localStorage.getItem('businessProfileId') || null;
  });

  const [businessType, setBusinessType] = useState(() => {
    return localStorage.getItem('businessType') || null;
  });

  const login = (userData, tokenData, extraData = {}) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', tokenData);

    // Store business-related data if present
    if (extraData.verificationStatus) {
      setVerificationStatus(extraData.verificationStatus);
      localStorage.setItem('verificationStatus', extraData.verificationStatus);
    }
    if (extraData.businessProfileId) {
      setBusinessProfileId(extraData.businessProfileId);
      localStorage.setItem('businessProfileId', extraData.businessProfileId);
    }
    if (extraData.businessType) {
      setBusinessType(extraData.businessType);
      localStorage.setItem('businessType', extraData.businessType);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setVerificationStatus(null);
    setBusinessProfileId(null);
    setBusinessType(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('verificationStatus');
    localStorage.removeItem('businessProfileId');
    localStorage.removeItem('businessType');
  };

  /** Update verification status after admin action or profile submission */
  const updateVerificationStatus = (status) => {
    setVerificationStatus(status);
    localStorage.setItem('verificationStatus', status);
  };

  /** Update business profile ID after registration */
  const updateBusinessProfileId = (profileId) => {
    setBusinessProfileId(profileId);
    localStorage.setItem('businessProfileId', profileId);
  };

  // Helper methods for role checks
  const isAdmin = () => user?.role === 'ADMIN';
  const isBusinessPartner = () => user?.role === 'BUSINESS_PARTNER';
  const isTraveler = () => user?.role === 'USER';
  const isApprovedBusiness = () => isBusinessPartner() && verificationStatus === 'APPROVED';

  return (
    <AuthContext.Provider value={{
      user, token,
      verificationStatus, businessProfileId, businessType,
      login, logout,
      updateVerificationStatus, updateBusinessProfileId,
      isAdmin, isBusinessPartner, isTraveler, isApprovedBusiness
    }}>
      {children}
    </AuthContext.Provider>
  );
};
