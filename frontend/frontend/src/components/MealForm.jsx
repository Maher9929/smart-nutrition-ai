import React, { useState } from 'react';
import { mealService } from '../services/mealService';

const MealForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    totalCalories: '',
    totalProteins: '',
    totalCarbs: '',
    totalFats: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    
    try {
      const dataToSend = {
        name: formData.name,
        description: formData.description,
        totalCalories: Number(formData.totalCalories),
        totalProteins: Number(formData.totalProteins) || 0,
        totalCarbs: Number(formData.totalCarbs) || 0,
        totalFats: Number(formData.totalFats) || 0
      };
      
      console.log('📤 Envoi des données:', dataToSend);
      
      const result = await mealService.createMeal(dataToSend);
      console.log('✅ Repas créé avec succès:', result);
      
      setSuccess(true);
      
      // Réinitialiser le formulaire
      setFormData({
        name: '',
        description: '',
        totalCalories: '',
        totalProteins: '',
        totalCarbs: '',
        totalFats: ''
      });
      
      // Cacher le message de succès après 3 secondes
      setTimeout(() => setSuccess(false), 3000);
      
    } catch (error) {
      console.error('❌ Erreur:', error);
      alert('❌ Erreur: ' + (error.response?.data?.message || 'Erreur de création'));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div>
      <h2 style={{ 
        margin: '0 0 2rem 0', 
        color: '#2d3748',
        fontSize: '1.8rem',
        textAlign: 'center'
      }}>
        📝 Saisie de Repas
      </h2>

      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        {success && (
          <div style={{
            marginBottom: '1.5rem',
            padding: '12px 16px',
            backgroundColor: '#c6f6d5',
            border: '1px solid #48bb78',
            borderRadius: '8px',
            color: '#22543d'
          }}>
            ✅ Repas ajouté avec succès !
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Titre du repas */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#2d3748',
              marginBottom: '8px'
            }}>
              Titre du repas *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
              placeholder="Ex: Déjeuner du midi"
              required
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '600',
              color: '#2d3748',
              marginBottom: '8px'
            }}>
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '16px',
                boxSizing: 'border-box',
                minHeight: '80px',
                resize: 'vertical'
              }}
              placeholder="Décrivez votre repas..."
              required
            />
          </div>

          {/* Informations Nutritionnelles */}
          <div style={{
            borderTop: '2px solid #e2e8f0',
            paddingTop: '1.5rem',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{
              color: '#2d3748',
              marginBottom: '1rem',
              fontSize: '1.2rem'
            }}>
              Informations Nutritionnelles
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem'
            }}>
              {/* Calories */}
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2d3748',
                  marginBottom: '8px'
                }}>
                  Calories *
                </label>
                <input
                  type="number"
                  name="totalCalories"
                  value={formData.totalCalories}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Ex: 450"
                  required
                />
              </div>

              {/* Protéines */}
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2d3748',
                  marginBottom: '8px'
                }}>
                  Protéines (g)
                </label>
                <input
                  type="number"
                  name="totalProteins"
                  value={formData.totalProteins}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Ex: 35"
                  step="0.1"
                />
              </div>

              {/* Glucides */}
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2d3748',
                  marginBottom: '8px'
                }}>
                  Glucides (g)
                </label>
                <input
                  type="number"
                  name="totalCarbs"
                  value={formData.totalCarbs}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Ex: 40"
                  step="0.1"
                />
              </div>

              {/* Lipides */}
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#2d3748',
                  marginBottom: '8px'
                }}>
                  Lipides (g)
                </label>
                <input
                  type="number"
                  name="totalFats"
                  value={formData.totalFats}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '16px',
                    boxSizing: 'border-box'
                  }}
                  placeholder="Ex: 12"
                  step="0.1"
                />
              </div>
            </div>
          </div>

          {/* Bouton de soumission */}
          <button 
            type="submit" 
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px 20px',
              backgroundColor: loading ? '#a0aec0' : '#48bb78',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => {
              if (!loading) e.target.style.backgroundColor = '#38a169';
            }}
            onMouseOut={(e) => {
              if (!loading) e.target.style.backgroundColor = '#48bb78';
            }}
          >
            {loading ? (
              <>
                <span style={{ marginRight: '8px' }}>⏳</span>
                Ajout en cours...
              </>
            ) : (
              '➕ Ajouter le repas'
            )}
          </button>
        </form>

        {/* Résumé nutritionnel */}
        {(formData.totalCalories || formData.totalProteins || formData.totalCarbs || formData.totalFats) && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#ebf8ff',
            border: '1px solid #bee3f8',
            borderRadius: '8px'
          }}>
            <h4 style={{
              color: '#2c5282',
              marginBottom: '0.5rem',
              fontSize: '1rem'
            }}>
              📊 Aperçu Nutritionnel
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.5rem',
              fontSize: '14px'
            }}>
              <div>🔥 Calories: <strong>{formData.totalCalories || 0}</strong></div>
              <div>💪 Protéines: <strong>{formData.totalProteins || 0}g</strong></div>
              <div>🍚 Glucides: <strong>{formData.totalCarbs || 0}g</strong></div>
              <div>🥑 Lipides: <strong>{formData.totalFats || 0}g</strong></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealForm;