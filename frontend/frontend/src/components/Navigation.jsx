// components/Navigation.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '1rem 2rem',
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      marginBottom: '2rem'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ fontSize: '2rem' }}>🍎</div>
          <Link 
            to="/dashboard" 
            style={{
              textDecoration: 'none',
              color: '#2d3748',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}
          >
            Smart Nutrition AI
          </Link>
        </div>

        {/* Menu de navigation */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link 
            to="/dashboard"
            style={{
              textDecoration: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              background: isActive('/dashboard') ? '#4299e1' : 'transparent',
              color: isActive('/dashboard') ? 'white' : '#4a5568',
              fontWeight: isActive('/dashboard') ? '600' : '500',
              transition: 'all 0.2s'
            }}
          >
            📊 Dashboard
          </Link>

          <Link 
            to="/meals"
            style={{
              textDecoration: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              background: isActive('/meals') ? '#ed8936' : 'transparent',
              color: isActive('/meals') ? 'white' : '#4a5568',
              fontWeight: isActive('/meals') ? '600' : '500',
              transition: 'all 0.2s'
            }}
          >
            📝 Saisie Repas
          </Link>

          <Link 
            to="/search"
            style={{
              textDecoration: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              background: isActive('/search') ? '#48bb78' : 'transparent',
              color: isActive('/search') ? 'white' : '#4a5568',
              fontWeight: isActive('/search') ? '600' : '500',
              transition: 'all 0.2s'
            }}
          >
            🔍 Recherche
          </Link>

          <Link 
            to="/analysis"
            style={{
              textDecoration: 'none',
              padding: '8px 16px',
              borderRadius: '8px',
              background: isActive('/analysis') ? '#9f7aea' : 'transparent',
              color: isActive('/analysis') ? 'white' : '#4a5568',
              fontWeight: isActive('/analysis') ? '600' : '500',
              transition: 'all 0.2s'
            }}
          >
            📸 Analyse Image
          </Link>
        </div>

        {/* Utilisateur + Déconnexion */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#4a5568', fontSize: '0.9rem' }}>
            👤 Utilisateur
          </span>
          <button 
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              window.location.href = '/';
            }}
            style={{
              padding: '8px 16px',
              background: '#f56565',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Déconnexion
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;