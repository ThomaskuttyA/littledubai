import React from 'react';
import { X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ImageModal = () => {
    const { previewImage, setPreviewImage } = useCart();

    if (!previewImage) return null;

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 3000,
                background: 'rgba(0,0,0,0.95)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                cursor: 'zoom-out'
            }}
            onClick={() => setPreviewImage(null)}
        >
            <div style={{ position: 'absolute', top: '2rem', right: '2rem' }}>
                <X
                    size={32}
                    style={{ color: '#fff', cursor: 'pointer' }}
                    onClick={() => setPreviewImage(null)}
                />
            </div>

            <img
                src={previewImage}
                alt="Preview"
                style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    boxShadow: '0 0 50px rgba(0,0,0,1)',
                    cursor: 'default',
                    animation: 'zoomIn 0.3s ease'
                }}
                onClick={(e) => e.stopPropagation()}
            />

            <style>{`
                @keyframes zoomIn {
                    from { transform: scale(0.9); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default ImageModal;
