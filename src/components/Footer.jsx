import React from 'react'
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react'

const Footer = () => {
    return (
        <footer style={{ background: '#050505', paddingTop: '5rem', borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
                    <div>
                        <div className="logo" style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '2px', marginBottom: '1.5rem' }}>
                            LITTLE <span className="gold-text">DUBAI</span>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            Defining luxury since 2026. Experience the soul of Dubai's boutique fashion from anywhere in the world.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            <li>About Us</li>
                            <li>Collections</li>
                            <li>Contact</li>
                            <li>Shipping & Returns</li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Newsletter</h4>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                style={{
                                    background: 'var(--bg-surface)',
                                    border: '1px solid var(--border)',
                                    padding: '0.75rem',
                                    color: '#fff',
                                    flex: 1
                                }}
                            />
                            <button style={{ background: 'var(--primary)', border: 'none', padding: '0.75rem 1rem' }}>
                                <Mail size={20} color="#000" />
                            </button>
                        </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Follow Us</h4>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <Instagram size={20} />
                            <Facebook size={20} />
                            <Twitter size={20} />
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border)', padding: '2rem 0', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    © 2026 Little Dubai. All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer
