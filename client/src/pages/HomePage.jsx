import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Vegetables', 'Fruits'];

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter(p => p.category === selectedCategory);

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchProducts();
                setProducts(data);
            } catch (err) {
                console.error('Failed to load products:', err);
                setError('Failed to load fresh goods. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, []);

    return (
        <>
            <section className="hero">
                <div style={{ position: 'relative', zIndex: 1, padding: '2rem' }}>
                    <h1 style={{ color: 'white' }}>Organic Living Awaits</h1>
                    <p style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Discover nature's finest selection of organic fruits, vegetables, and pantry essentials.
                        Sustainably sourced, delivered fresh to your door.
                    </p>
                    <button className="btn btn-secondary" style={{
                        background: 'var(--secondary)',
                        color: 'white',
                        fontSize: '1.2rem',
                        padding: '1rem 2rem',
                        borderRadius: '50px',
                        boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
                    }}>
                        Shop Fresh Now
                    </button>
                </div>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.4)'
                }}></div>
            </section>

            <section className="container" style={{ padding: '4rem 2rem' }}>
                <h2 className="section-title">Fresh Arrivals</h2>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
                            style={{
                                borderRadius: '50px',
                                padding: '0.5rem 1.5rem',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '4rem' }}>Loading fresh goods...</div>
                ) : error ? (
                    <div style={{ textAlign: 'center', padding: '4rem', color: 'red' }}>{error}</div>
                ) : (
                    <div className="grid grid-cols-4" style={{ gap: '2rem' }}>
                        {filteredProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </section>

            <section className="container" style={{ padding: '0 2rem 4rem' }}>
                <div style={{
                    background: 'var(--primary)',
                    borderRadius: '2rem',
                    padding: '4rem',
                    color: 'white',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>Join the Earthy Family</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2rem', position: 'relative', zIndex: 1 }}>
                        Get 10% off your first order when you subscribe to our newsletter for sustainable living tips.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{ padding: '1rem', borderRadius: '50px', border: 'none', width: '300px' }}
                        />
                        <button className="btn" style={{ background: 'var(--secondary)', color: 'white', borderRadius: '50px', padding: '0 2rem' }}>Subscribe</button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;
