// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import ProductSearch from './components/ProductSearch';
import MealForm from './components/MealForm';
import ImageUpload from './components/ImageUpload';
import Navigation from './components/Navigation';
import './App.css';
import NutritionStats from './components/NutritionStats';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('token', 'demo-token');
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Page de chargement
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{
          background: 'white',
          padding: '3rem',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #e2e8f0',
            borderTop: '3px solid #4299e1',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          <p style={{ color: '#4a5568', fontWeight: '500' }}>Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div style={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        {user ? (
          <>
            <Navigation />
            <main style={{ 
              padding: '0 2rem 2rem 2rem',
              maxWidth: '1200px',
              margin: '0 auto'
            }}>
              <Routes>
                
                <Route path="/stats" element={<NutritionStats />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/meals" element={<MealForm />} />
                <Route path="/search" element={<ProductSearch />} />
                <Route path="/analysis" element={<ImageUpload />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </main>
          </>
        ) : (
          <Routes>
            <Route path="/login" element={
              <Login onLogin={handleLogin} onShowRegister={() => window.location.href = '/register'} />
            } />
            <Route path="/register" element={
              <Register onRegister={() => window.location.href = '/login'} onShowLogin={() => window.location.href = '/login'} />
            } />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          
        )}
      </div>
    </Router>
  );
}

export default App;