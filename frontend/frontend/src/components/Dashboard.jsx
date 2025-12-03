// Dashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#2d3748', marginBottom: '1rem' }}>
          🎉 Bienvenue dans Smart Nutrition AI !
        </h2>
        <p style={{ color: '#718096', lineHeight: '1.6' }}>
          Votre application de suivi nutritionnel est maintenant opérationnelle.
          Les fonctionnalités avancées seront intégrées progressivement.
        </p>
      </div>
      
      {/* Gardez vos cartes mais avec navigate() au lieu de onNavigate */}
    </div>
  );
};

export default Dashboard;