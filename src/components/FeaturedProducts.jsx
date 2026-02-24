import React from 'react'
import { ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const products = [
    { id: 1, name: 'Royal Gold Chronograph', price: 'AED 4,500', image: 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?q=80&w=1974' },
    { id: 2, name: 'Diamond Solitaire Pendent', price: 'AED 8,200', image: 'https://images.unsplash.com/photo-1594913217326-8798e27c1977?q=80&w=1935' },
    { id: 3, name: 'Amber Oud Edition', price: 'AED 1,200', image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=1948' },
    { id: 4, name: 'Velvet Evening Clutch', price: 'AED 2,800', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=2070' },
]

const FeaturedProducts = () => {
    const { addToCart, setPreviewImage } = useCart();

    return (
        <section className="section-padding" id="shop">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Featured Selection</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Curated pieces from our latest collection</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
                    {products.map((product) => (
                        <div key={product.id} className="product-card" style={{ background: 'var(--bg-card)', borderRadius: '4px', overflow: 'hidden' }}>
                            <div
                                style={{ height: '320px', position: 'relative', background: '#000', cursor: 'zoom-in' }}
                                onClick={() => setPreviewImage(product.image)}
                            >
                                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div className="product-overlay" style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'rgba(0,0,0,0.4)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '1rem',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease'
                                }}>
                                    <button
                                        className="icon-btn"
                                        onClick={() => addToCart(product)}
                                    >
                                        <ShoppingCart size={20} />
                                    </button>
                                    <button className="icon-btn"><Heart size={20} /></button>
                                </div>
                            </div>
                            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{product.name}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: '600' }}>{product.price}</p>
                                <button
                                    className="gold-button"
                                    style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', fontSize: '0.85rem' }}
                                    onClick={() => addToCart(product)}
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
        .product-card:hover .product-overlay {
          opacity: 1 !important;
        }
        .icon-btn {
          background: #fff;
          color: #000;
          border: none;
          padding: 10px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease;
        }
        .icon-btn:hover {
          background: var(--primary);
          transform: scale(1.1);
        }
      `}</style>
        </section>
    )
}

export default FeaturedProducts
