import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Generation() {
  const navigate = useNavigate();
  const location = useLocation();
  const extracted = location.state?.extracted || JSON.parse(localStorage.getItem('extractedData') || '{}');
  const cautionFinale = location.state?.cautionFinale || 0;
  const typeMarche = location.state?.typeMarche || 'National';

  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState([]);
  const [selectedDocs, setSelectedDocs] = useState({
    avis_v1: true,
    bordereau: true,
  });

  const docs = [
    { key: 'avis_v1', label: 'Avis de Marché V1', desc: 'Version provisoire — avant TGR', icon: '📄' },
    { key: 'bordereau', label: "Bordereau d'Envoi", desc: 'Document d\'accompagnement administratif', icon: '📋' },
  ];

  const generateAvisV1 = () => {
    const date = new Date().toLocaleDateString('fr-FR');
    return `
CONSEIL RÉGIONAL DE L'ORIENTAL
SERVICE DES MARCHÉS PUBLICS
═══════════════════════════════════════════════════

AVIS D'APPEL D'OFFRES — VERSION PROVISOIRE (V1)
Date de génération : ${date}

═══════════════════════════════════════════════════

OBJET DU MARCHÉ :
${extracted.objet || '—'}

SERVICE DEMANDEUR :
${extracted.service_demandeur || '—'}

TYPE DE MARCHÉ : ${typeMarche}
TYPE DE PRESTATION : ${extracted.type_prestation || '—'}

ESTIMATION FINANCIÈRE :
Montant estimatif HT : ${Number(extracted.estimation_ht || 0).toLocaleString()} DH
Caution provisoire : ${cautionFinale.toLocaleString()} DH (2% de l'estimation)

DATE ET LIEU D'OUVERTURE DES PLIS :
Date limite de réception des offres : ${extracted.date_limite || '—'}
Lieu d'ouverture : ${extracted.lieu_ouverture || '—'}

PIÈCES ADMINISTRATIVES REQUISES :
${(extracted.pieces_administratives || []).map((p, i) => `${i + 1}. ${p}`).join('\n')}

PIÈCES TECHNIQUES REQUISES :
${(extracted.pieces_techniques || []).map((p, i) => `${i + 1}. ${p}`).join('\n')}

═══════════════════════════════════════════════════
Document généré automatiquement — En attente de validation TGR
═══════════════════════════════════════════════════
    `.trim();
  };

  const generateBordereau = () => {
    const date = new Date().toLocaleDateString('fr-FR');
    return `
CONSEIL RÉGIONAL DE L'ORIENTAL
SERVICE DES MARCHÉS PUBLICS
═══════════════════════════════════════════════════

BORDEREAU D'ENVOI
Date : ${date}

═══════════════════════════════════════════════════

Objet de l'envoi : Dossier d'appel d'offres
Marché : ${extracted.objet || '—'}
Service demandeur : ${extracted.service_demandeur || '—'}
Type de marché : ${typeMarche}

DOCUMENTS TRANSMIS :
☐ 1. Avis d'appel d'offres (V1 provisoire)
☐ 2. Cahier des Prescriptions Spéciales (CPS)
☐ 3. Règlement de Consultation (RC)
☐ 4. Bordereau des prix estimatif

INFORMATIONS FINANCIÈRES :
Estimation HT : ${Number(extracted.estimation_ht || 0).toLocaleString()} DH
Caution provisoire : ${cautionFinale.toLocaleString()} DH

Transmis à : Trésorerie Générale du Royaume (TGR)
Pour : Visa et observations éventuelles

═══════════════════════════════════════════════════
Signature et cachet du service :


___________________________
═══════════════════════════════════════════════════
    `.trim();
  };

  const handleGenerate = async () => {
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1500));

    const results = [];
    if (selectedDocs.avis_v1) {
      results.push({ key: 'avis_v1', label: 'Avis de Marché V1', content: generateAvisV1() });
    }
    if (selectedDocs.bordereau) {
      results.push({ key: 'bordereau', label: "Bordereau d'Envoi", content: generateBordereau() });
    }

    setGenerated(results);
    setGenerating(false);
  };

  const handleDownload = (doc) => {
    const blob = new Blob([doc.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.key}_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAll = () => {
    generated.forEach(doc => handleDownload(doc));
  };

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', color: '#1a1a1a', marginBottom: '6px' }}>
          Génération des Documents
        </h1>
        <p style={{ fontSize: '14px', color: '#6c757d' }}>
          Étape 4 — Génération automatique des documents finaux
        </p>
      </div>

      {generated.length === 0 && (
        <>
          <div style={{
            backgroundColor: '#ffffff',
            border: '0.5px solid #e9ecef',
            borderRadius: '12px',
            padding: '20px',
            marginBottom: '24px',
          }}>
            <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a', marginBottom: '16px' }}>
              📄 Sélectionnez les documents à générer
            </div>
            {docs.map((doc) => (
              <div key={doc.key} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 0',
                borderBottom: '0.5px solid #f0f0f0',
              }}>
                <input
                  type="checkbox"
                  checked={selectedDocs[doc.key]}
                  onChange={(e) => setSelectedDocs(prev => ({ ...prev, [doc.key]: e.target.checked }))}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '20px' }}>{doc.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a' }}>
                    {doc.label}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6c757d' }}>{doc.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            backgroundColor: '#E6F1FB',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '24px',
            fontSize: '13px',
            color: '#185FA5',
          }}>
            💡 Les documents seront générés avec toutes les informations extraites et validées
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating || !Object.values(selectedDocs).some(Boolean)}
            style={{
              backgroundColor: generating ? '#adb5bd' : '#1D9E75',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: generating ? 'not-allowed' : 'pointer',
            }}
          >
            {generating ? 'Génération en cours...' : 'Générer les documents'}
          </button>
        </>
      )}

      {generated.length > 0 && (
        <>
          <div style={{
            backgroundColor: '#EAF3DE',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '24px',
            fontSize: '13px',
            color: '#3B6D11',
          }}>
            ✅ {generated.length} document(s) généré(s) avec succès
          </div>

          {generated.map((doc) => (
            <div key={doc.key} style={{
              backgroundColor: '#ffffff',
              border: '0.5px solid #e9ecef',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '16px',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
              }}>
                <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a' }}>
                  📄 {doc.label}
                </div>
                <button
                  onClick={() => handleDownload(doc)}
                  style={{
                    backgroundColor: '#1D9E75',
                    color: 'white',
                    border: 'none',
                    padding: '6px 14px',
                    borderRadius: '6px',
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  ↓ Télécharger
                </button>
              </div>
              <pre style={{
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                padding: '16px',
                fontSize: '12px',
                color: '#495057',
                whiteSpace: 'pre-wrap',
                lineHeight: '1.6',
                maxHeight: '300px',
                overflowY: 'auto',
                fontFamily: 'Courier New, monospace',
              }}>
                {doc.content}
              </pre>
            </div>
          ))}

          <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
            <button
              onClick={handleDownloadAll}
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
              ↓ Tout télécharger
            </button>
            <button
              onClick={() => { setGenerated([]); }}
              style={{
                backgroundColor: '#f8f9fa',
                color: '#6c757d',
                border: '0.5px solid #dee2e6',
                padding: '12px 24px',
                borderRadius: '8px',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              Régénérer
            </button>
            <button
              onClick={() => navigate('/')}
              style={{
                backgroundColor: '#f8f9fa',
                color: '#6c757d',
                border: '0.5px solid #dee2e6',
                padding: '12px 24px',
                borderRadius: '8px',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              ← Tableau de bord
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Generation;