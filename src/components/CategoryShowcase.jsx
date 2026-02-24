import React from 'react'

const categories = [
  { id: 1, name: 'Jewelry', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070', span: '1 / 2' },
  { id: 2, name: 'Watches', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1999', span: '1 / 1' },
  { id: 3, name: 'Perfumes', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=2048', span: '1 / 1' },
]

import { useCart } from '../context/CartContext'

const CategoryShowcase = () => {
  const { setPreviewImage } = useCart();
  return (
    <section className="section-padding" style={{ background: 'var(--bg-surface)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Shop By Category</h2>
            <div style={{ height: '3px', width: '60px', background: 'var(--primary)' }}></div>
          </div>
          <a href="#all" style={{ color: 'var(--primary)', fontWeight: '500' }}>View All Categories →</a>
        </div>

        <div className="category-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {categories.map((cat) => (
            <div key={cat.id} className="category-card" style={{
              height: '400px',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '8px',
              cursor: 'pointer'
            }}>
              <div className="cat-img" style={{
                height: '100%',
                width: '100%',
                backgroundImage: `url(${cat.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transition: 'transform 0.6s ease',
                cursor: 'zoom-in'
              }}
                onClick={() => setPreviewImage(cat.image)}
              ></div>
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                padding: '2rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
              }}>
                <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '0.5rem' }}>{cat.name}</h3>
                <span style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>Shop Now →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .category-card:hover .cat-img {
          transform: scale(1.1);
        }
      `}</style>
    </section>
  )
}

export default CategoryShowcase
