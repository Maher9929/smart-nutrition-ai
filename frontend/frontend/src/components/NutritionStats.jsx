import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { statsService } from '../services/statsService';

const NutritionStats = () => {
  const [activeTab, setActiveTab] = useState('daily');
  const [dailyStats, setDailyStats] = useState(null);
  const [weeklyStats, setWeeklyStats] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState(null);
  const [macroStats, setMacroStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Couleurs pour les graphiques
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
  const MACRO_COLORS = ['#0088FE', '#00C49F', '#FF8042'];

  useEffect(() => {
    loadAllStats();
  }, []);

  const loadAllStats = async () => {
    setLoading(true);
    try {
      const [daily, weekly, monthly, macros] = await Promise.all([
        statsService.getDailyStats(),
        statsService.getWeeklyStats(),
        statsService.getMonthlyStats(),
        statsService.getMacroDistribution()
      ]);

      setDailyStats(daily);
      setWeeklyStats(weekly);
      setMonthlyStats(monthly);
      setMacroStats(macros);
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  // Formatage des données pour les graphiques
  const formatWeeklyData = (data) => {
    return data?.dailyData?.map(day => ({
      name: day.day,
      Calories: day.totalCalories,
      Protéines: day.totalProteins,
      Glucides: day.totalCarbs,
      Lipides: day.totalFats
    })) || [];
  };

  const formatMacroData = (data) => {
    return data?.distribution || [];
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px' 
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '3px solid #e2e8f0',
            borderTop: '3px solid #4299e1',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 1rem'
          }}></div>
          <p style={{ color: '#718096' }}>Chargement des statistiques...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '1rem' }}>
      <h2 style={{ 
        textAlign: 'center', 
        color: '#2d3748',
        marginBottom: '2rem',
        fontSize: '1.8rem'
      }}>
        📈 Statistiques Nutritionnelles
      </h2>

      {/* Navigation par onglets */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        marginBottom: '2rem',
        gap: '1rem'
      }}>
        {['daily', 'weekly', 'monthly', 'macros'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              background: activeTab === tab ? '#4299e1' : 'white',
              color: activeTab === tab ? 'white' : '#4a5568',
              border: `2px solid ${activeTab === tab ? '#4299e1' : '#e2e8f0'}`,
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
          >
            {tab === 'daily' && '📅 Quotidien'}
            {tab === 'weekly' && '📊 Hebdomadaire'}
            {tab === 'monthly' && '📈 Mensuel'}
            {tab === 'macros' && '🥗 Macros'}
          </button>
        ))}
      </div>

      {/* Statistiques Quotidiennes */}
      {activeTab === 'daily' && dailyStats && (
        <div>
          <h3 style={{ textAlign: 'center', color: '#4a5568', marginBottom: '2rem' }}>
            Aujourd'hui - {new Date().toLocaleDateString('fr-FR')}
          </h3>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            <StatCard 
              title="Calories" 
              value={dailyStats.totalCalories} 
              unit="kcal" 
              color="#FF6B6B"
              icon="🔥"
            />
            <StatCard 
              title="Protéines" 
              value={dailyStats.totalProteins} 
              unit="g" 
              color="#4ECDC4"
              icon="💪"
            />
            <StatCard 
              title="Glucides" 
              value={dailyStats.totalCarbs} 
              unit="g" 
              color="#45B7D1"
              icon="🍚"
            />
            <StatCard 
              title="Lipides" 
              value={dailyStats.totalFats} 
              unit="g" 
              color="#96CEB4"
              icon="🥑"
            />
            <StatCard 
              title="Repas" 
              value={dailyStats.mealCount} 
              unit="" 
              color="#FECA57"
              icon="📝"
            />
          </div>
        </div>
      )}

      {/* Statistiques Hebdomadaires */}
      {activeTab === 'weekly' && weeklyStats && (
        <div>
          <h3 style={{ textAlign: 'center', color: '#4a5568', marginBottom: '2rem' }}>
            Semaine du {new Date(weeklyStats.startDate).toLocaleDateString('fr-FR')}
          </h3>
          
          <div style={{ height: '400px', marginBottom: '2rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={formatWeeklyData(weeklyStats)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Calories" fill="#8884d8" />
                <Bar dataKey="Protéines" fill="#82ca9d" />
                <Bar dataKey="Glucides" fill="#ffc658" />
                <Bar dataKey="Lipides" fill="#ff8042" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Résumé hebdomadaire */}
          <div style={{
            background: '#f7fafc',
            padding: '1.5rem',
            borderRadius: '12px',
            marginTop: '2rem'
          }}>
            <h4 style={{ color: '#2d3748', marginBottom: '1rem' }}>📋 Résumé de la Semaine</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div>Total Calories: <strong>{weeklyStats.totals.totalCalories}</strong></div>
              <div>Total Protéines: <strong>{weeklyStats.totals.totalProteins}g</strong></div>
              <div>Total Glucides: <strong>{weeklyStats.totals.totalCarbs}g</strong></div>
              <div>Total Lipides: <strong>{weeklyStats.totals.totalFats}g</strong></div>
              <div>Nombre de repas: <strong>{weeklyStats.totals.mealCount}</strong></div>
              <div>Moyenne/repas: <strong>{weeklyStats.totals.averageCaloriesPerMeal} kcal</strong></div>
            </div>
          </div>
        </div>
      )}

      {/* Distribution des Macros */}
      {activeTab === 'macros' && macroStats && (
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ color: '#4a5568', marginBottom: '2rem' }}>
            Distribution des Macronutriments
          </h3>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '2rem',
            alignItems: 'center'
          }}>
            {/* Graphique circulaire */}
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={formatMacroData(macroStats)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {formatMacroData(macroStats).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={MACRO_COLORS[index % MACRO_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Détails des macros */}
            <div style={{ textAlign: 'left' }}>
              <h4 style={{ color: '#2d3748', marginBottom: '1rem' }}>Détails Nutritionnels</h4>
              {macroStats.distribution.map((macro, index) => (
                <div key={macro.name} style={{ 
                  marginBottom: '1rem',
                  padding: '1rem',
                  background: '#f7fafc',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${MACRO_COLORS[index]}`
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem'
                  }}>
                    <span style={{ fontWeight: '600', color: '#2d3748' }}>
                      {macro.name}
                    </span>
                    <span style={{ 
                      background: MACRO_COLORS[index],
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '0.8rem'
                    }}>
                      {macro.value}%
                    </span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#718096' }}>
                    {macro.calories} kcal • {macro.grams}g
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Composant Carte de Statistique
const StatCard = ({ title, value, unit, color, icon }) => (
  <div style={{
    background: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
    borderLeft: `4px solid ${color}`
  }}>
    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
      {icon}
    </div>
    <h4 style={{ 
      margin: '0 0 0.5rem 0', 
      color: '#4a5568',
      fontSize: '0.9rem'
    }}>
      {title}
    </h4>
    <div style={{ 
      fontSize: '1.5rem', 
      fontWeight: 'bold',
      color: color
    }}>
      {value} {unit}
    </div>
  </div>
);

export default NutritionStats;