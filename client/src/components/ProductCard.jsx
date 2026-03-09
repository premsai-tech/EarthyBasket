import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus, Check, ImageOff } from 'lucide-react';

import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [added, setAdded] = React.useState(false);
    const [imageError, setImageError] = React.useState(false);

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div className="card">
            <Link to={`/product/${product._id}`}>
                <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                    {imageError || !product.image ? (
                        <div style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: '#f3f4f6',
                            color: 'var(--text-muted)'
                        }}>
                            <ImageOff size={40} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
                            <span style={{ fontSize: '0.875rem', fontWeight: '500', opacity: 0.7 }}>Image unavailable</span>
                        </div>
                    ) : (
                        <img
                            src={product.image}
                            alt={product.name}
                            onError={() => setImageError(true)}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                            onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                        />
                    )}
                    <div style={{
                        position: 'absolute',
                        top: '1rem',
                        left: '1rem',
                        background: 'rgba(255,255,255,0.9)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: 'var(--primary)'
                    }}>
                        {product.category}
                    </div>
                </div>
            </Link>

            <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.5rem' }}>
                    <Star size={16} fill="var(--secondary)" color="var(--secondary)" />
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        {product.rating} ({product.numReviews})
                    </span>
                </div>

                <Link to={`/product/${product._id}`}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '600' }}>{product.name}</h3>
                </Link>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary)' }}>
                        ₹{product.price ? product.price.toFixed(2) : '0.00'}
                    </span>

                    <button
                        className={`btn ${added ? 'btn-primary' : 'btn-outline'}`}
                        onClick={handleAddToCart}
                        style={{ borderRadius: '50%', padding: '0.5rem', width: '40px', height: '40px', transition: 'all 0.3s ease' }}
                    >
                        {added ? <Check size={20} /> : <Plus size={20} />}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
