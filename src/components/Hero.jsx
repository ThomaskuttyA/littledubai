import React from 'react'

const Hero = () => {
    return (
        <section style={{ height: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'url("https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: -1
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.1) 100%)' }}></div>
            </div>

            <div className="container">
                <div className="fade-in" style={{ maxWidth: '600px' }}>
                    <h2 className="font-serif" style={{ fontSize: '1rem', color: 'var(--primary)', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                        Exclusive Collection 2026
                    </h2>
                    <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: '1.1', marginBottom: '2rem', fontWeight: '700' }}>
                        Elevate Your <span className="gold-text">Elegance</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '450px' }}>
                        Discover the pinnacle of luxury fashion and accessories, curated for those who appreciate the finer things in life.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <button className="gold-button">Shop Collection</button>
                        <button style={{ background: 'transparent', border: '1px solid var(--text-main)', color: 'var(--text-main)', padding: '0.75rem 1.5rem', fontWeight: '500' }}>
                            Explore More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
