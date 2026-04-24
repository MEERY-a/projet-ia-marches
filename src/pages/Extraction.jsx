import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Extraction() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [extracted, setExtracted] = useState(null);
  const [error, setError] = useState(null);

  const readFileAsText = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => resolve('');
      reader.readAsText(file);
    });
  };

  const extractWithGroq = async (content) => {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.REACT_APP_GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `Tu es un expert en marchés publics marocains. 
            Analyse les documents fournis et extrais les informations en JSON uniquement.
            Réponds UNIQUEMENT avec un objet JSON valide, sans texte avant ou après.
            Format requis :
            {
              "objet": "...",
              "service_demandeur": "...",
              "estimation_ht": 0,
              "date_limite": "...",
              "lieu_ouverture": "...",
              "type_prestation": "...",
              "pieces_administratives": ["...", "..."],
              "pieces_techniques": ["...", "..."]
            }`
          },
          {
            role: 'user',
            content: `Voici les documents du marché :\n\n${content}`
          }
        ],
        temperature: 0.1,
      }),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error?.message || 'Erreur API Groq');
    }

    const data = await response.json();

    if (!data.choices || data.choices.length === 0) {
      throw new Error('Réponse vide de Groq');
    }

    const text = data.choices[0].message.content;

// Cherche le JSON dans la réponse
const jsonMatch = text.match(/\{[\s\S]*\}/);
if (!jsonMatch) {
  throw new Error('Aucun JSON trouvé dans la réponse de l\'IA');
}

const clean = jsonMatch[0].trim();
return JSON.parse(clean);
  };

  const handleExtraction = async () => {
    setLoading(true);
    setError(null);
    try {
      const files = location.state?.files;
      let content = '';

      if (files?.cps) {
        const text = await readFileAsText(files.cps);
        content += `\n\n=== CPS ===\n${text}`;
      }
      if (files?.rc) {
        const text = await readFileAsText(files.rc);
        content += `\n\n=== RC ===\n${text}`;
      }
      if (files?.estimation) {
        const text = await readFileAsText(files.estimation);
        content += `\n\n=== ESTIMATION ===\n${text}`;
      }

      if (!content.trim()) {
        setError('Impossible de lire les fichiers. Assurez-vous qu\'ils sont en format texte.');
        setLoading(false);
        return;
      }

      const result = await extractWithGroq(content);
      setExtracted(result);
      localStorage.setItem('extractedData', JSON.stringify(result));
    } catch (err) {
      setError('Erreur lors de l\'extraction : ' + err.message);
    }
    setLoading(false);
  };

  const fields = extracted ? [
    { label: 'Objet du marché', value: extracted.objet, icon: '📋' },
    { label: 'Service demandeur', value: extracted.service_demandeur, icon: '🏛️' },
    { label: 'Estimation HT', value: extracted.estimation_ht ? `${Number(extracted.estimation_ht).toLocaleString()} DH` : '—', icon: '💰' },
    { label: 'Date limite', value: extracted.date_limite, icon: '📅' },
    { label: 'Lieu d\'ouverture', value: extracted.lieu_ouverture, icon: '📍' },
    { label: 'Type de prestation', value: extracted.type_prestation, icon: '🔧' },
  ] : [];

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', color: '#1a1a1a', marginBottom: '6px' }}>
          Extraction IA
        </h1>
        <p style={{ fontSize: '14px', color: '#6c757d' }}>
          Étape 2 — Groq analyse vos documents et extrait les informations clés
        </p>
      </div>

      {!extracted && !loading && (
        <div style={{
          backgroundColor: '#ffffff',
          border: '0.5px solid #e9ecef',
          borderRadius: '12px',
          padding: '32px',
          textAlign: 'center',
          marginBottom: '24px',
        }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>⚡</div>
          <div style={{ fontSize: '15px', fontWeight: '500', color: '#1a1a1a', marginBottom: '8px' }}>
            Prêt à analyser vos documents
          </div>
          <div style={{ fontSize: '13px', color: '#6c757d', marginBottom: '24px' }}>
            L'IA va extraire automatiquement toutes les informations clés
          </div>
          <button
            onClick={handleExtraction}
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
            Lancer l'extraction IA
          </button>
        </div>
      )}

      {loading && (
        <div style={{
          backgroundColor: '#ffffff',
          border: '0.5px solid #e9ecef',
          borderRadius: '12px',
          padding: '48px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '32px', marginBottom: '16px' }}>⚡</div>
          <div style={{ fontSize: '15px', fontWeight: '500', color: '#1a1a1a', marginBottom: '8px' }}>
            Analyse en cours...
          </div>
          <div style={{ fontSize: '13px', color: '#6c757d' }}>
            Groq analyse vos documents, veuillez patienter
          </div>
        </div>
      )}

      {error && (
        <div style={{
          backgroundColor: '#FCEBEB',
          border: '0.5px solid #F09595',
          borderRadius: '8px',
          padding: '12px 16px',
          marginBottom: '16px',
          fontSize: '13px',
          color: '#A32D2D',
        }}>
          ⚠️ {error}
        </div>
      )}

      {extracted && (
        <>
          <div style={{
            backgroundColor: '#EAF3DE',
            borderRadius: '8px',
            padding: '12px 16px',
            marginBottom: '24px',
            fontSize: '13px',
            color: '#3B6D11',
          }}>
            ✅ Extraction réussie — {fields.length} informations extraites
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
            {fields.map((field) => (
              <div key={field.label} style={{
                backgroundColor: '#ffffff',
                border: '0.5px solid #e9ecef',
                borderRadius: '12px',
                padding: '16px',
              }}>
                <div style={{ fontSize: '11px', color: '#6c757d', marginBottom: '6px' }}>
                  {field.icon} {field.label}
                </div>
                <div style={{ fontSize: '14px', fontWeight: '500', color: '#1a1a1a' }}>
                  {field.value || '—'}
                </div>
              </div>
            ))}
          </div>

          {extracted.pieces_administratives && (
            <div style={{
              backgroundColor: '#ffffff',
              border: '0.5px solid #e9ecef',
              borderRadius: '12px',
              padding: '16px',
              marginBottom: '12px',
            }}>
              <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a', marginBottom: '12px' }}>
                📁 Pièces administratives requises
              </div>
              {extracted.pieces_administratives.map((piece, i) => (
                <div key={i} style={{
                  fontSize: '13px',
                  color: '#495057',
                  padding: '6px 0',
                  borderBottom: i < extracted.pieces_administratives.length - 1 ? '0.5px solid #f0f0f0' : 'none',
                }}>
                  {i + 1}. {piece}
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
            <button
              onClick={() => navigate('/validation', { state: { extracted } })}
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
              Passer à la validation →
            </button>
            <button
              onClick={() => { setExtracted(null); setError(null); }}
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
              Relancer l'extraction
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Extraction;