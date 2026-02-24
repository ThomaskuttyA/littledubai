import React from 'react'
import { ShoppingBag, Search, User, Menu } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Header = () => {
    const { cartCount, setIsCartOpen } = useCart();

    return (
        <header className="glass-morphism" style={{ position: 'fixed', top: 0, width: '100%', zIndex: 1000, height: '80px', display: 'flex', alignItems: 'center' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <div className="logo" style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '2px' }}>
                    LITTLE <span className="gold-text">DUBAI</span>
                </div>

                <nav style={{ display: 'none', gap: '2rem' }}>
                    {['Collections', 'New Arrivals', 'Trending', 'Shop'].map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} style={{ color: 'var(--text-main)', fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: '500' }}>
                            {item}
                        </a>
                    ))}
                </nav>

                <div className="actions" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <Search size={20} className="icon-hover" />
                    <User size={20} className="icon-hover" />
                    <div
                        style={{ position: 'relative', cursor: 'pointer' }}
                        onClick={() => setIsCartOpen(true)}
                    >
                        <ShoppingBag size={20} className="icon-hover" />
                        {cartCount > 0 && (
                            <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--primary)', color: '#000', borderRadius: '50%', fontSize: '0.65rem', width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                                {cartCount}
                            </span>
                        )}
                    </div>
                    <Menu size={24} style={{ display: 'none' }} />
                </div>
            </div>
            <style>{`
        .icon-hover:hover {
          color: var(--primary);
          transform: scale(1.1);
        }
        @media (min-width: 768px) {
          nav { display: flex !important; }
        }
      `}</style>
        </header>
    )
}

export default Header
