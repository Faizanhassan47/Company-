import React from 'react';

export const ServiceManagerMobileGraphic: React.FC = () => {
  return (
    <div className="system-graphic service-manager-mobile-graphic">
      <div style={{ display: 'flex', gap: '1rem', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}>
        <img
          src="/projects/service-manager.png"
          alt="Service Manager System field service mobile app"
          style={{ width: '70%', maxWidth: 520, borderRadius: '12px' }}
        />
      </div>
    </div>
  );
};
