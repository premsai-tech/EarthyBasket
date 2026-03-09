import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';

const CartPage = () => {
    const { cart, removeFromCart, updateQty } = useCart();

    const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2);

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <ShoppingBag size={64} color="var(--text-muted)" style={{ margin: '0 auto 1rem' }} />
                <h2>Your basket is empty</h2>
                <Link to="/" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <h1 className="section-title">Your Basket</h1>

            <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {cart.map((item) => (
                        <div key={item._id} className="card" style={{ display: 'flex', padding: '1rem', alignItems: 'center', gap: '1rem' }}>
                            <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />

                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.name}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>₹{item.price.toFixed(2)}</p>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#f5f5f5', borderRadius: '50px', padding: '0.25rem 0.5rem' }}>
                                <button onClick={() => updateQty(item._id, item.qty - 1)} style={{ padding: '0.25rem 0.5rem', fontWeight: 'bold' }}>-</button>
                                <span style={{ fontSize: '0.9rem', minWidth: '20px', textAlign: 'center' }}>{item.qty}</span>
                                <button onClick={() => updateQty(item._id, item.qty + 1)} style={{ padding: '0.25rem 0.5rem', fontWeight: 'bold' }}>+</button>
                            </div>

                            <div style={{ fontWeight: '600', fontSize: '1.1rem', minWidth: '80px', textAlign: 'right' }}>
                                ₹{(item.price * item.qty).toFixed(2)}
                            </div>

                            <button
                                onClick={() => removeFromCart(item._id)}
                                style={{ padding: '0.5rem', color: '#ff4d4f', opacity: 0.8 }}
                                title="Remove item"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="card" style={{ padding: '2rem', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Summary</h3>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                        <span>₹{total}</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontWeight: '700', fontSize: '1.25rem' }}>
                        <span>Total</span>
                        <span style={{ color: 'var(--primary)' }}>₹{total}</span>
                    </div>

                    <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center', boxSizing: 'border-box' }}>
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
