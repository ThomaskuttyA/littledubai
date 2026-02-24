import React, { useState } from 'react';
import { X, ShoppingCart, MessageCircle, ChevronRight, ChevronLeft, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetailsModal = () => {
    const { selectedProduct, setSelectedProduct, addToCart } = useCart();
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(0);

    if (!selectedProduct) return null;

    const { name, price, images, description, sizes, colors } = selectedProduct;

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        addToCart({ ...selectedProduct, size: selectedSize, color: colors[selectedColor] });
    };

    const handleBuyNow = () => {
        // Logic for direct checkout can be added here
        handleAddToCart();
    };

    return (
        <div
            className="modal-overlay"
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 3000,
                background: 'rgba(0,0,0,0.85)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem',
                animation: 'fadeIn 0.3s ease'
            }}
            onClick={() => setSelectedProduct(null)}
        >
            <div
                className="modal-content"
                style={{
                    background: 'var(--bg-card)',
                    width: '100%',
                    maxWidth: '1000px',
                    maxHeight: '90vh',
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    position: 'relative',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                    animation: 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={() => setSelectedProduct(null)}
                    style={{
                        position: 'absolute',
                        top: '1.5rem',
                        right: '1.5rem',
                        zIndex: 10,
                        background: 'rgba(255,255,255,0.1)',
                        border: 'none',
                        color: '#fff',
                        padding: '8px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(4px)'
                    }}
                >
                    <X size={24} />
                </button>

                <div className="modal-body" style={{ display: 'flex', height: '100%', overflowY: 'auto' }}>
                    {/* Image Section */}
                    <div style={{ flex: 1, background: '#111', minHeight: '400px', position: 'relative' }}>
                        <img
                            src={selectedProduct.image}
                            alt={name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    {/* Details Section */}
                    <div style={{ flex: 1, padding: '3rem', color: '#fff', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ marginBottom: '2rem' }}>
                            <p style={{ color: 'var(--primary)', letterSpacing: '0.1em', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                                Premium Collection
                            </p>
                            <h2 className="font-serif" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{name}</h2>
                            <p style={{ fontSize: '1.5rem', color: 'var(--primary)', fontWeight: '600' }}>{price}</p>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.6)' }}>
                                Select Size (EU)
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                                {['40', '41', '42', '43', '44', '45'].map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        style={{
                                            padding: '0.75rem 1.25rem',
                                            background: selectedSize === size ? 'var(--primary)' : 'transparent',
                                            border: `1px solid ${selectedSize === size ? 'var(--primary)' : 'rgba(255,255,255,0.2)'}`,
                                            color: selectedSize === size ? '#000' : '#fff',
                                            fontSize: '0.9rem',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s ease'
                                        }}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h4 style={{ fontSize: '0.9rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.6)' }}>
                                Description
                            </h4>
                            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                                This premium footwear merges traditional craftsmanship with contemporary design. Crafted from high-quality materials for ultimate comfort and style. Perfect for any luxury setting.
                            </p>
                        </div>

                        <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <button
                                className="gold-button"
                                style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                                onClick={handleAddToCart}
                            >
                                <ShoppingCart size={20} />
                                Add to Cart
                            </button>
                            <button
                                style={{
                                    padding: '1rem',
                                    background: '#25D366',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: '4px',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    cursor: 'pointer'
                                }}
                                onClick={() => {
                                    handleAddToCart();
                                    // Additional WA logic could go here
                                }}
                            >
                                <MessageCircle size={20} />
                                WhatsApp order
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { transform: translateY(20px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                .modal-body::-webkit-scrollbar {
                    width: 4px;
                }
                .modal-body::-webkit-scrollbar-thumb {
                    background: var(--primary);
                    border-radius: 10px;
                }
                @media (max-width: 768px) {
                    .modal-body {
                        flex-direction: column;
                    }
                    .modal-content {
                        max-height: 95vh;
                    }
                }
            `}</style>
        </div>
    );
};

export default ProductDetailsModal;
