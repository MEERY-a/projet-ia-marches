import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  const steps = [
    { num: 1, title: 'Upload Documents', desc: 'CPS, RC et Estimation', path: '/upload', icon: '↑', color: '#E6F1FB' },
    { num: 2, title: 'Extraction IA', desc: 'Groq analyse les documents', path: '/extraction', icon: '⚡', color: '#EAF3DE' },
    { num: 3, title: 'Validation Métier', desc: 'Vérification des règles', path: '/validation', icon: '✓', color: '#FAEEDA' },
    { num: 4, title: 'Génération Docs', desc: 'Avis de marché + Bordereau', path: '/generation', icon: '↓', color: '#E1F5EE' },
  ];

  return (
    <div style={{ padding: '32px' }}>

      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', color: '#1a1a1a', marginBottom: '6px' }}>
          Tableau de bord
        </h1>
        <p style={{ fontSize: '14px', color: '#6c757d' }}>
          Assistant intelligent pour la gestion des marchés publics
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '32px' }}>
        {[
          { label: 'Marchés traités', value: '0' },
          { label: 'Documents générés', value: '0' },
          { label: 'Temps moyen', value: '—' },
          { label: 'Taux de précision', value: '—' },
        ].map((stat) => (
          <div key={stat.label} style={{
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            padding: '16px',
          }}>
            <div style={{ fontSize: '11px', color: '#6c757d', marginBottom: '4px' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '24px', fontWeight: '500', color: '#1a1a1a' }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '500', color: '#1a1a1a', marginBottom: '16px' }}>
          Pipeline de traitement
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {steps.map((step) => (
            <div
              key={step.num}
              onClick={() => navigate(step.path)}
              style={{
                backgroundColor: '#ffffff',
                border: '0.5px solid #e9ecef',
                borderRadius: '12px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'border-color 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#1D9E75'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#e9ecef'}
            >
              <div style={{
                width: '36px', height: '36px',
                backgroundColor: step.color,
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', marginBottom: '12px'
              }}>
                {step.icon}
              </div>
              <div style={{ fontSize: '11px', color: '#adb5bd', marginBottom: '4px' }}>
                Étape {step.num}
              </div>
              <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a', marginBottom: '4px' }}>
                {step.title}
              </div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>
                {step.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bouton démarrer */}
      <button
        onClick={() => navigate('/upload')}
        style={{
          backgroundColor: '#1D9E75',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          borderRadius: '8px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
        }}
      >
        + Nouveau marché
      </button>

    </div>
  );
}

export default Dashboard;