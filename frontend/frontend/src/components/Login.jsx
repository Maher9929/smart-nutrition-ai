import React, { useState } from 'react'
import { authService } from '../services/authService'

const Login = ({ onLogin, onShowRegister }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Veuillez remplir tous les champs')
      return
    }

    setLoading(true)

    try {
      const result = await authService.login(email, password)
      onLogin({ 
        name: result.user.name,
        email: result.user.email,
        token: result.token
      })
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDemoLogin = () => {
    // Mode démo sans base de données
    onLogin({ 
      name: 'Utilisateur Demo',
      email: 'demo@example.com',
      token: 'demo-token'
    })
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '80vh'
    }}>
      <div style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        maxWidth: '400px',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ margin: 0, color: '#2d3748', marginBottom: '0.5rem' }}>
            🔐 Connexion
          </h2>
          <p style={{ margin: 0, color: '#718096' }}>
            Accédez à votre compte
          </p>
        </div>

        {error && (
          <div style={{ 
            background: '#fed7d7',
            border: '1px solid #feb2b2',
            color: '#c53030',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem',
              fontWeight: '600',
              color: '#2d3748'
            }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                border: error ? '2px solid #e53e3e' : '2px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem',
              fontWeight: '600',
              color: '#2d3748'
            }}>
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Votre mot de passe"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                border: error ? '2px solid #e53e3e' : '2px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              background: loading ? '#a0aec0' : 'linear-gradient(135deg, #48bb78, #38a169)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              marginBottom: '1rem'
            }}
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          color: '#718096',
          margin: '1.5rem 0',
          fontSize: '0.9rem'
        }}>
          ou
        </div>

        <button 
          onClick={handleDemoLogin}
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #ed8936, #dd6b20)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '1rem',
            marginBottom: '1.5rem'
          }}
        >
          🚀 Accéder à la démo
        </button>

        <div style={{ 
          textAlign: 'center', 
          borderTop: '1px solid #e2e8f0',
          paddingTop: '1.5rem'
        }}>
          <p style={{ margin: 0, color: '#718096' }}>
            Pas de compte ?{' '}
            <button 
              onClick={onShowRegister}
              style={{
                background: 'none',
                border: 'none',
                color: '#4299e1',
                cursor: 'pointer',
                fontWeight: '600',
                textDecoration: 'underline'
              }}
            >
              S'inscrire
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
