import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import { Star, Truck, ShieldCheck, Heart } from 'lucide-react';

import { useCart } from '../context/CartContext';

const ProductPage = () => {
    const { addToCart } = useCart();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadProduct = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await fetchProductById(id);
                setProduct(data);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch the product details.');
            } finally {
                setLoading(false);
            }
        };
        loadProduct();
    }, [id]);

    if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div>;
    if (error) return <div className="container" style={{ padding: '4rem', textAlign: 'center', color: 'red' }}>{error}</div>;
    if (!product) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Product not found</div>;

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

                {/* Image Section */}
                <div style={{ borderRadius: '2rem', overflow: 'hidden', height: '500px', boxShadow: 'var(--shadow-lg)' }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                {/* Details Section */}
                <div>
                    <span className="badge" style={{ marginBottom: '1rem', display: 'inline-block' }}>{product.category}</span>
                    <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--primary)' }}>{product.name}</h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', color: 'var(--secondary)' }}>
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={20} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                            ))}
                        </div>
                        <span style={{ color: 'var(--text-muted)' }}>{product.numReviews} Reviews</span>
                    </div>

                    <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        {product.description}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--primary)' }}>
                            ₹{product.price ? product.price.toFixed(2) : '0.00'}
                        </span>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid var(--border)',
                            borderRadius: '50px',
                            overflow: 'hidden'
                        }}>
                            <button style={{ padding: '1rem', background: 'white' }}>-</button>
                            <span style={{ padding: '0 1rem', fontWeight: '600' }}>1</span>
                            <button style={{ padding: '1rem', background: 'white' }}>+</button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                        <button
                            className="btn btn-primary"
                            onClick={() => addToCart(product)}
                            style={{ padding: '1rem 3rem', borderRadius: '50px', fontSize: '1.1rem', flex: 1 }}
                        >
                            Add to Basket
                        </button>
                        <button className="btn btn-outline" style={{ borderRadius: '50%', padding: '1rem', width: '60px', height: '60px' }}>
                            <Heart size={24} />
                        </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ padding: '0.75rem', background: '#F0FDF4', borderRadius: '50%', color: 'var(--primary)' }}>
                                <Truck size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Free Delivery</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>On orders over ₹500</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <div style={{ padding: '0.75rem', background: '#FFF7ED', borderRadius: '50%', color: 'var(--secondary)' }}>
                                <ShieldCheck size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Organic Certified</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>100% Guaranteed Fresh</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductPage;
