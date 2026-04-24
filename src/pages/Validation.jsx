import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Validation() {
  const navigate = useNavigate();
  const location = useLocation();
  const extracted = location.state?.extracted || JSON.parse(localStorage.getItem('extractedData') || '{}');

  const estimation = Number(extracted.estimation_ht) || 0;
  const caution = estimation * 0.02;
  const cautionPlafond = 200000;
  const cautionFinale = Math.min(caution, cautionPlafond);

  const getTypeMarche = () => {
    const type = (extracted.type_prestation || '').toLowerCase();
    const isTraveaux = type.includes('travaux');
    if (estimation <= 1000000) return { label: 'Simplifié', color: '#EAF3DE', textColor: '#3B6D11' };
    if (isTraveaux && estimation <= 10000000) return { label: 'National', color: '#E6F1FB', textColor: '#185FA5' };
    if (!isTraveaux && estimation <= 1000000) return { label: 'National', color: '#E6F1FB', textColor: '#185FA5' };
    if (isTraveaux && estimation >= 75550000) return { label: 'International', color: '#FAEEDA', textColor: '#854F0B' };
    if (!isTraveaux && estimation >= 5364050) return { label: 'International', color: '#FAEEDA', textColor: '#854F0B' };
    return { label: 'National', color: '#E6F1FB', textColor: '#185FA5' };
  };

  const typeMarche = getTypeMarche();

  const validations = [
    {
      id: 'caution',
      label: 'Caution provisoire',
      status: caution <= cautionPlafond ? 'ok' : 'warning',
      message: caution <= cautionPlafond
        ? `Caution calculée : ${cautionFinale.toLocaleString()} DH (2% de l'estimation)`
        : `Caution plafonnée à ${cautionPlafond.toLocaleString()} DH (plafond réglementaire)`,
    },
    {
      id: 'estimation',
      label: 'Estimation financière',
      status: estimation > 0 ? 'ok' : 'error',
      message: estimation > 0
        ? `Estimation détectée : ${estimation.toLocaleString()} DH HT`
        : 'Estimation non trouvée dans les documents',
    },
    {
      id: 'objet',
      label: 'Objet du marché',
      status: extracted.objet ? 'ok' : 'error',
      message: extracted.objet
        ? `Objet identifié : ${extracted.objet}`
        : 'Objet du marché non trouvé',
    },
    {
      id: 'pieces',
      label: 'Pièces administratives',
      status: extracted.pieces_administratives?.length > 0 ? 'ok' : 'warning',
      message: extracted.pieces_administratives?.length > 0
        ? `${extracted.pieces_administratives.length} pièces identifiées`
        : 'Aucune pièce administrative détectée',
    },
    {
      id: 'date',
      label: 'Date limite',
      status: extracted.date_limite ? 'ok' : 'warning',
      message: extracted.date_limite
        ? `Date limite : ${extracted.date_limite}`
        : 'Date limite non trouvée',
    },
  ];

  const hasErrors = validations.some(v => v.status === 'error');
  const hasWarnings = validations.some(v => v.status === 'warning');

  const statusIcon = { ok: '✅', warning: '⚠️', error: '❌' };
  const statusBg = { ok: '#EAF3DE', warning: '#FAEEDA', error: '#FCEBEB' };
  const statusColor = { ok: '#3B6D11', warning: '#854F0B', error: '#A32D2D' };

  return (
    <div style={{ padding: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: '500', color: '#1a1a1a', marginBottom: '6px' }}>
          Validation Métier
        </h1>
        <p style={{ fontSize: '14px', color: '#6c757d' }}>
          Étape 3 — Vérification automatique des règles métier
        </p>
      </div>

      {/* Type de marché */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '0.5px solid #e9ecef',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: '11px', color: '#6c757d', marginBottom: '4px' }}>
            Type de marché détecté
          </div>
          <div style={{ fontSize: '15px', fontWeight: '500', color: '#1a1a1a' }}>
            Marché {typeMarche.label}
          </div>
          <div style={{ fontSize: '12px', color: '#6c757d', marginTop: '2px' }}>
            Estimation : {estimation.toLocaleString()} DH HT
          </div>
        </div>
        <div style={{
          backgroundColor: typeMarche.color,
          color: typeMarche.textColor,
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: '500',
        }}>
          {typeMarche.label}
        </div>
      </div>

      {/* Caution calculée */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '0.5px solid #e9ecef',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '24px',
      }}>
        <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a', marginBottom: '16px' }}>
          💰 Calcul automatique de la caution provisoire
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          {[
            { label: 'Estimation HT', value: `${estimation.toLocaleString()} DH` },
            { label: 'Taux réglementaire', value: '2%' },
            { label: 'Caution provisoire', value: `${cautionFinale.toLocaleString()} DH` },
          ].map((item) => (
            <div key={item.label} style={{
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              padding: '12px',
            }}>
              <div style={{ fontSize: '11px', color: '#6c757d', marginBottom: '4px' }}>
                {item.label}
              </div>
              <div style={{ fontSize: '16px', fontWeight: '500', color: '#1a1a1a' }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
        {caution > cautionPlafond && (
          <div style={{
            marginTop: '12px',
            fontSize: '12px',
            color: '#854F0B',
            backgroundColor: '#FAEEDA',
            padding: '8px 12px',
            borderRadius: '6px',
          }}>
            ⚠️ La caution calculée dépasse le plafond de 200 000 DH — plafonnée automatiquement
          </div>
        )}
      </div>

      {/* Résultats validation */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '0.5px solid #e9ecef',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '24px',
      }}>
        <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a', marginBottom: '16px' }}>
          ✓ Résultats de la validation
        </div>
        {validations.map((v, i) => (
          <div key={v.id} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 0',
            borderBottom: i < validations.length - 1 ? '0.5px solid #f0f0f0' : 'none',
          }}>
            <div style={{
              backgroundColor: statusBg[v.status],
              borderRadius: '6px',
              padding: '4px 8px',
              fontSize: '12px',
            }}>
              {statusIcon[v.status]}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: '500', color: '#1a1a1a' }}>
                {v.label}
              </div>
              <div style={{ fontSize: '12px', color: statusColor[v.status] }}>
                {v.message}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Résumé global */}
      <div style={{
        backgroundColor: hasErrors ? '#FCEBEB' : hasWarnings ? '#FAEEDA' : '#EAF3DE',
        borderRadius: '8px',
        padding: '12px 16px',
        marginBottom: '24px',
        fontSize: '13px',
        color: hasErrors ? '#A32D2D' : hasWarnings ? '#854F0B' : '#3B6D11',
      }}>
        {hasErrors
          ? '❌ Des erreurs critiques ont été détectées — vérifiez les documents avant de continuer'
          : hasWarnings
          ? '⚠️ Validation réussie avec avertissements — vous pouvez continuer'
          : '✅ Tous les contrôles sont validés — prêt pour la génération'}
      </div>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          onClick={() => navigate('/generation', { state: { extracted, cautionFinale, typeMarche: typeMarche.label } })}
          disabled={hasErrors}
          style={{
            backgroundColor: hasErrors ? '#adb5bd' : '#1D9E75',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '500',
            cursor: hasErrors ? 'not-allowed' : 'pointer',
          }}
        >
          Générer les documents →
        </button>
        <button
          onClick={() => navigate('/extraction')}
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
          ← Retour extraction
        </button>
      </div>
    </div>
  );
}

export default Validation;