import React, { useState } from 'react';
import { productService } from '../services/productService';

const ProductSearch = () => {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const result = await productService.searchProducts(query);
      setProducts(result.products);
    } catch (error) {
      console.error('Erreur recherche:', error);
      alert(error.response?.data?.message || 'Erreur lors de la recherche');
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
        🔍 Recherche de Produits
      </h2>

      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '2rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <form onSubmit={handleSearch} style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Rechercher un produit alimentaire..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                flex: 1,
                padding: '12px 16px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '16px'
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '12px 24px',
                background: loading ? '#a0aec0' : '#4299e1',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                fontWeight: '600'
              }}
            >
              {loading ? '🔍 Recherche...' : '🔍 Rechercher'}
            </button>
          </div>
        </form>

        <div style={{
          display: 'grid',
          gap: '1rem',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))'
        }}>
          {products.map(product => (
            <div key={product._id} style={{
              background: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#2d3748' }}>
                {product.name}
              </h3>
              <p style={{ 
                margin: '0 0 1rem 0', 
                color: '#718096',
                fontSize: '0.9rem'
              }}>
                {product.category}
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '0.5rem',
                fontSize: '0.9rem'
              }}>
                <div>🔥 {product.calories} kcal</div>
                <div>💪 {product.proteins}g</div>
                <div>🍚 {product.carbs}g</div>
                <div>🥑 {product.fats}g</div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && query && !loading && (
          <p style={{ 
            textAlign: 'center', 
            color: '#718096',
            marginTop: '2rem'
          }}>
            Aucun produit trouvé pour "{query}"
          </p>
        )}

        {!query && (
          <p style={{ 
            textAlign: 'center', 
            color: '#a0aec0',
            marginTop: '2rem',
            fontStyle: 'italic'
          }}>
            Entrez un nom de produit pour commencer la recherche
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductSearch;