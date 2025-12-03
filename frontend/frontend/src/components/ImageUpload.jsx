import React, { useState } from 'react';
import { mealService } from '../services/mealService';

const ImageUpload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setAnalysisResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) {
      alert('Veuillez sélectionner une image d\'abord');
      return;
    }

    setLoading(true);
    try {
      const result = await mealService.analyzeMeal(selectedImage);
      setAnalysisResult(result.analysis);
      console.log('✅ Analyse réussie:', result);
    } catch (error) {
      console.error('❌ Erreur analyse:', error);
      alert('Erreur lors de l\'analyse: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ 
        margin: '0 0 2rem 0', 
        color: '#2d3748',
        fontSize: '1.8rem',
        textAlign: 'center'
      }}>
        📸 Analyse d'Image IA
      </h2>

      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        {/* Zone de téléchargement */}
        <div style={{
          border: '2px dashed #cbd5e0',
          borderRadius: '12px',
          padding: '2rem',
          textAlign: 'center',
          marginBottom: '2rem',
          backgroundColor: '#f7fafc'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📷</div>
          <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>
            Téléchargez une photo de votre repas
          </h3>
          <p style={{ color: '#718096', marginBottom: '1.5rem' }}>
            Notre IA analysera automatiquement les aliments et calculera les calories
          </p>
          
          <input
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            style={{ display: 'none' }}
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              background: '#9f7aea',
              color: 'white',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '16px'
            }}
          >
            📁 Choisir une image
          </label>
        </div>

        {/* Aperçu de l'image */}
        {previewUrl && (
          <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
            <h4 style={{ color: '#2d3748', marginBottom: '1rem' }}>Aperçu de l'image</h4>
            <img 
              src={previewUrl} 
              alt="Aperçu du repas" 
              style={{
                maxWidth: '100%',
                maxHeight: '300px',
                borderRadius: '12px',
                border: '2px solid #e2e8f0'
              }}
            />
            <button
              onClick={handleAnalyze}
              disabled={loading}
              style={{
                marginTop: '1rem',
                padding: '12px 24px',
                background: loading ? '#a0aec0' : '#ed8936',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: '600'
              }}
            >
              {loading ? '🧠 Analyse en cours...' : '🤖 Analyser avec IA'}
            </button>
          </div>
        )}

        {/* Résultats de l'analyse */}
        {analysisResult && (
          <div style={{
            backgroundColor: '#f0fff4',
            border: '1px solid #9ae6b4',
            borderRadius: '12px',
            padding: '1.5rem'
          }}>
            <h4 style={{ color: '#22543d', marginBottom: '1rem' }}>
              🎯 Résultats de l'analyse IA
            </h4>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h5 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>Aliments détectés:</h5>
              <ul style={{ paddingLeft: '1.5rem', color: '#4a5568' }}>
                {analysisResult.detectedFoods.map((food, index) => (
                  <li key={index}>
                    {food.name} ({Math.round(food.confidence * 100)}% de confiance)
                  </li>
                ))}
              </ul>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
              backgroundColor: 'white',
              padding: '1rem',
              borderRadius: '8px'
            }}>
              <div>🔥 Calories totales: <strong>{analysisResult.totalCalories}</strong></div>
              <div>💪 Protéines: <strong>{analysisResult.totalProteins}g</strong></div>
              <div>🍚 Glucides: <strong>{analysisResult.totalCarbs}g</strong></div>
              <div>🥑 Lipides: <strong>{analysisResult.totalFats}g</strong></div>
            </div>
          </div>
        )}

        {!previewUrl && !analysisResult && (
          <div style={{
            textAlign: 'center',
            color: '#a0aec0',
            fontStyle: 'italic',
            marginTop: '2rem'
          }}>
            Sélectionnez une image de repas pour commencer l'analyse
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;