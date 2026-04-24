import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function UploadDocuments() {
  const navigate = useNavigate();
  const [files, setFiles] = useState({ cps: null, rc: null, estimation: null });
  const [loading, setLoading] = useState(false);

  const handleFileChange = (type, e) => {
    const file = e.target.files[0];
    if (file) setFiles(prev => ({ ...prev, [type]: file }));
  };

  const handleSubmit = async () => {
    if (!files.cps && !files.rc && !files.estimation) {
      alert('Veuillez uploader au moins un document.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/extraction', { state: { files } });
    }, 1000);
  };

  const docs = [
    { key: 'cps', label: 'Cahier des Prescriptions Spéciales (CPS)', desc: 'Document principal du marché', color: '#E6F1FB', required: true },
    { key: 'rc', label: 'Règlement de Consultation (RC)', desc: 'Conditions de participation', color: '#EAF3DE', required: true },
    { key: 'estimation', label: "Document d'Estimation", desc: 'Estimation financière du marché', color: '#FAEEDA', required: false },
  ];

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', color: '#1a1a1a', marginBottom: '6px' }}>
          Upload des Documents
        </h1>
        <p style={{ fontSize: '14px', color: '#6c757d' }}>
          Étape 1 — Uploadez les documents du marché pour lancer l'analyse IA
        </p>
      </div>

      <div style={{ display: 'grid', gap: '16px', marginBottom: '32px' }}>
        {docs.map((doc) => (
          <div key={doc.key} style={{
            backgroundColor: '#ffffff',
            border: `0.5px solid ${files[doc.key] ? '#1D9E75' : '#e9ecef'}`,
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}>
            <div style={{
              width: '44px', height: '44px',
              backgroundColor: doc.color,
              borderRadius: '8px',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px', flexShrink: 0,
            }}>
              📄
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a', marginBottom: '2px' }}>
                {doc.label}
                {doc.required && <span style={{ color: '#E24B4A', marginLeft: '4px' }}>*</span>}
              </div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>{doc.desc}</div>
              {files[doc.key] && (
                <div style={{ fontSize: '12px', color: '#1D9E75', marginTop: '4px' }}>
                  ✓ {files[doc.key].name}
                </div>
              )}
            </div>
            <label style={{
              backgroundColor: files[doc.key] ? '#f0faf6' : '#f8f9fa',
              color: files[doc.key] ? '#1D9E75' : '#6c757d',
              border: `0.5px solid ${files[doc.key] ? '#1D9E75' : '#dee2e6'}`,
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '13px',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}>
              {files[doc.key] ? 'Changer' : 'Choisir fichier'}
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                style={{ display: 'none' }}
                onChange={(e) => handleFileChange(doc.key, e)}
              />
            </label>
          </div>
        ))}
      </div>

      {/* Info box */}
      <div style={{
        backgroundColor: '#E6F1FB',
        borderRadius: '8px',
        padding: '12px 16px',
        marginBottom: '24px',
        fontSize: '13px',
        color: '#185FA5',
      }}>
        💡 Formats acceptés : PDF, Word (.doc, .docx) — L'IA extraira automatiquement les informations clés
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          onClick={handleSubmit}
          disabled={loading || (!files.cps && !files.rc)}
          style={{
            backgroundColor: loading || (!files.cps && !files.rc) ? '#adb5bd' : '#1D9E75',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: loading || (!files.cps && !files.rc) ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Chargement...' : 'Lancer l\'analyse IA →'}
        </button>
      </div>
    </div>
  );
}

export default UploadDocuments;