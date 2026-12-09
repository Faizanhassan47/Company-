import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X } from 'lucide-react';
// @ts-ignore
import FocusTrap from 'focus-trap-react';
import { initAnalytics } from '../../utils/analytics';
import './CookieBanner.css';

export const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('tekmora_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('tekmora_cookie_consent', 'granted');
    setIsVisible(false);
    // Initialize analytics immediately upon consent
    initAnalytics();
  };

  const handleDecline = () => {
    localStorage.setItem('tekmora_cookie_consent', 'denied');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="cookie-banner-overlay"
          initial={{ y: 150, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 150, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <FocusTrap>
            <div className="cookie-banner-content" role="dialog" aria-modal="true" aria-labelledby="cookie-banner-title">
              <div className="cookie-banner-info">
                <div className="cookie-banner-title" id="cookie-banner-title">
                  <ShieldCheck size={14} className="text-orange" />
                  <span>Cookies & analytics</span>
                </div>
                <p className="cookie-banner-text">
                  We use minimal analytics cookies to understand site performance. We do not sell your data.
                </p>
              </div>
              <div className="cookie-banner-actions">
                <button className="btn btn-secondary btn-sm" onClick={handleDecline}>
                  Decline
                </button>
                <button className="btn btn-orange btn-sm" onClick={handleAccept}>
                  Accept
                </button>
                <button
                  className="cookie-close-btn"
                  onClick={handleDecline}
                  aria-label="Close cookie banner"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </FocusTrap>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
