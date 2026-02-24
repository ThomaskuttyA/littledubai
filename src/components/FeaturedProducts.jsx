import React from 'react'
import { ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const products = [
    {
        id: 1,
        name: 'Prime Elite Sneaker',
        price: 'AED 850',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070',
        description: 'Elite performance meets street style. Features dual-density cushioning and breathable mesh.',
        sizes: ['40', '41', '42', '43', '44', '45'],
        colors: ['Red/Black', 'White/Blue']
    },
    {
        id: 2,
        name: 'Oxford Classic Leather',
        price: 'AED 1,200',
        image: 'https://images.unsplash.com/photo-1614252235316-8c857738b5f2?q=80&w=1930',
        description: 'Handcrafted Italian leather oxfords. The pinnacle of formal sophistication.',
        sizes: ['39', '40', '41', '42', '43', '44'],
        colors: ['Bespoke Brown', 'Midnight Black']
    },
    {
        id: 3,
        name: 'Vanguard Urban Runner',
        price: 'AED 650',
        image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1898',
        description: 'Lightweight design for the modern metropolitan. Responsive energy return in every step.',
        sizes: ['38', '39', '40', '41', '42', '43', '44'],
        colors: ['Solar Yellow', 'Phantom Grey']
    },
    {
        id: 4,
        name: 'Azure Suede Loafers',
        price: 'AED 950',
        image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=2069',
        description: 'Premium azure suede with a minimalist silhouette. Perfect for casual elegance.',
        sizes: ['40', '41', '42', '43', '44', '45'],
        colors: ['Azure Blue', 'Sand Beige']
    },
]

const FeaturedProducts = () => {
    const { addToCart, setSelectedProduct } = useCart();

    return (
        <section className="section-padding" id="shop">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Premium Footwear</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Meticulously crafted for style and comfort</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                    {products.map((product) => (
                        <div key={product.id} className="product-card" style={{ background: 'var(--bg-card)', borderRadius: '8px', overflow: 'hidden', transition: 'transform 0.3s ease' }}>
                            <div
                                style={{ height: '350px', position: 'relative', background: '#000', cursor: 'pointer' }}
                                onClick={() => setSelectedProduct(product)}
                            >
                                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div className="product-overlay" style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'rgba(0,0,0,0.3)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '1rem',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease'
                                }}>
                                    <button
                                        className="icon-btn"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedProduct(product);
                                        }}
                                    >
                                        <ShoppingCart size={20} />
                                    </button>
                                    <button className="icon-btn" onClick={(e) => e.stopPropagation()}><Heart size={20} /></button>
                                </div>
                            </div>
                            <div style={{ padding: '1.5rem', textAlign: 'center' }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: '500' }}>{product.name}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '1.2rem' }}>{product.price}</p>
                                <button
                                    className="gold-button"
                                    style={{ width: '100%', marginTop: '1.25rem', padding: '0.75rem', fontSize: '0.85rem', borderRadius: '4px' }}
                                    onClick={() => setSelectedProduct(product)}
                                >
                                    View Details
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
