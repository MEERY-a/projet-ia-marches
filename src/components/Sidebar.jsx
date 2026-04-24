import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { path: '/', label: 'Tableau de bord', icon: '◈' },
  { path: '/upload', label: 'Upload Documents', icon: '↑' },
  { path: '/extraction', label: 'Extraction IA', icon: '⚡' },
  { path: '/validation', label: 'Validation Métier', icon: '✓' },
  { path: '/generation', label: 'Génération Docs', icon: '↓' },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{
      width: '240px',
      minHeight: '100vh',
      backgroundColor: '#ffffff',
      borderRight: '1px solid #e9ecef',
      display: 'flex',
      flexDirection: 'column',
      padding: '0',
    }}>
      <div style={{
        padding: '24px 20px',
        borderBottom: '1px solid #e9ecef',
      }}>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#1a1a1a' }}>
          Conseil Régional
        </div>
        <div style={{ fontSize: '13px', fontWeight: '600', color: '#1a1a1a' }}>
          de l'Oriental
        </div>
        <div style={{ fontSize: '11px', color: '#6c757d', marginTop: '4px' }}>
          Service des Marchés
        </div>
      </div>

      <div style={{ padding: '12px 0' }}>
        <div style={{
          fontSize: '10px',
          color: '#adb5bd',
          padding: '8px 20px 4px',
          textTransform: 'uppercase',
          letterSpacing: '0.08em'
        }}>
          Pipeline
        </div>
        {menuItems.map((item, index) => (
          <div
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 20px',
              cursor: 'pointer',
              backgroundColor: location.pathname === item.path ? '#f0faf6' : 'transparent',
              borderLeft: location.pathname === item.path ? '2px solid #1D9E75' : '2px solid transparent',
              color: location.pathname === item.path ? '#1D9E75' : '#6c757d',
              fontSize: '13px',
              fontWeight: location.pathname === item.path ? '500' : '400',
              transition: 'all 0.15s',
            }}
          >
            <span style={{ fontSize: '14px' }}>{item.icon}</span>
            <span>{index + 1}. {item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;