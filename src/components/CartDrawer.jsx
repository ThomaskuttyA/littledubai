import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
    const {
        cart,
        isCartOpen,
        setIsCartOpen,
        updateQuantity,
        removeFromCart,
        cartTotal,
        checkoutToWhatsApp
    } = useCart();

    if (!isCartOpen) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            display: 'flex',
            justifyContent: 'flex-end',
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)'
        }} onClick={() => setIsCartOpen(false)}>
            <div
                style={{
                    width: '100%',
                    maxWidth: '450px',
                    background: 'var(--bg-surface)',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '-10px 0 30px rgba(0,0,0,0.5)'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{
                    padding: '2rem',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h2 className="font-serif" style={{ fontSize: '1.5rem' }}>Your Cart</h2>
                    <X
                        size={24}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setIsCartOpen(false)}
                    />
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                            <ShoppingBag size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                            <p style={{ color: 'var(--text-muted)' }}>Your cart is empty</p>
                            <button
                                className="gold-button"
                                style={{ marginTop: '2rem' }}
                                onClick={() => setIsCartOpen(false)}
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {cart.map((item) => (
                                <div key={item.id} style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.name}</h3>
                                        <p style={{ color: 'var(--primary)', fontWeight: '600' }}>{item.price}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.75rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: '4px' }}>
                                                <button
                                                    style={{ padding: '4px 8px', background: 'none', border: 'none', color: '#fff' }}
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span style={{ fontSize: '0.9rem', width: '24px', textAlign: 'center' }}>{item.quantity}</span>
                                                <button
                                                    style={{ padding: '4px 8px', background: 'none', border: 'none', color: '#fff' }}
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                            <button
                                                style={{ fontSize: '0.8rem', color: '#ff4d4f', background: 'none', border: 'none' }}
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ padding: '2rem', borderTop: '1px solid var(--border)', background: 'var(--bg-card)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                        <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>AED {cartTotal.toLocaleString()}</span>
                    </div>
                    <button
                        className="gold-button"
                        style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}
                        disabled={cart.length === 0}
                        onClick={checkoutToWhatsApp}
                    >
                        Checkout via WhatsApp
                    </button>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem' }}>
                        Your order will be sent to our WhatsApp for confirmation.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;
