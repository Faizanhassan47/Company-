import React from 'react';

export const EmsInterfaceGraphic: React.FC = () => {
  return (
    <div className="system-graphic ems-graphic">
      <div className="graphic-header">
        <div className="window-dots">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
        </div>
        <div className="window-title">EMS Employee Portal // Workforce & Attendance</div>
        <div className="window-status">
          <span className="status-indicator"></span>
          <span className="status-text font-mono">RBAC ACTIVE (TIER-1)</span>
        </div>
      </div>

      <div className="graphic-body">
        <div className="graphic-sidebar">
          <div className="sidebar-brand">
            <span className="brand-dot"></span>
            <span>EMS</span>
          </div>
          <div className="sidebar-group">
            <div className="sidebar-label font-mono">MODULES</div>
            <div className="sidebar-item active">
              <span className="sidebar-icon">❖</span> Dashboard
            </div>
            <div className="sidebar-item">
              <span className="sidebar-icon">▤</span> Employees
            </div>
            <div className="sidebar-item">
              <span className="sidebar-icon">◈</span> Attendance
            </div>
            <div className="sidebar-item">
              <span className="sidebar-icon">◓</span> Leave Requests
            </div>
          </div>
        </div>
        <div className="graphic-main">
          <div className="main-title">Employee Overview</div>
          <div className="kpi-row">
            <div className="kpi-card"><span>Total</span><strong>248</strong></div>
            <div className="kpi-card"><span>Present</span><strong>219</strong></div>
            <div className="kpi-card"><span>On Leave</span><strong>16</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};
