import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../services/api';

const CheckoutPage = () => {
    const { cart, clearCart } = useCart();
    const { user, refreshOrderCount } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: '',
        mobileNumber: '',
        address: ''
    });
    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('');
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0).toFixed(2);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleProceedToPayment = (e) => {
        e.preventDefault();
        if (!formData.fullName || !formData.mobileNumber || !formData.address) {
            setError('Please fill in all delivery details');
            return;
        }
        setError(null);
        setStep(2);
    };

    const handlePlaceOrder = async () => {
        if (cart.length === 0) {
            setError('Your cart is empty');
            return;
        }

        if (!paymentMethod) {
            setError('Please select a payment method');
            return;
        }

        setLoading(true);
        setError(null);

        const userId = user ? user._id : null;

        const orderData = {
            userId,
            items: cart.map(item => ({
                name: item.name,
                qty: item.qty,
                price: item.price,
                product: item._id
            })),
            totalPrice: Number(total),
            deliveryAddress: formData,
            paymentMethod: paymentMethod,
            orderStatus: 'Placed'
        };

        try {
            await createOrder(orderData);
            clearCart();
            if (userId && refreshOrderCount) {
                await refreshOrderCount(userId);
            }
            // Show success message and redirect
            navigate('/order-confirmation', { state: { message: 'Order placed successfully' } });
        } catch (err) {
            console.error('Checkout failed', err);
            setError(err.response?.data?.message || 'Failed to process order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h2>Your basket is empty</h2>
                <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <h1 className="section-title">Checkout</h1>
            
            {error && (
                <div style={{ background: '#FEE2E2', color: '#B91C1C', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
                    {error}
                </div>
            )}

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                <div className="card" style={{ padding: '2rem' }}>
                    {step === 1 ? (
                        <>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Delivery Details</h3>
                            <form onSubmit={handleProceedToPayment} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
                                    <input 
                                        type="text" 
                                        name="fullName" 
                                        value={formData.fullName} 
                                        onChange={handleChange} 
                                        required 
                                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', boxSizing: 'border-box' }} 
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Mobile Number</label>
                                    <input 
                                        type="text" 
                                        name="mobileNumber" 
                                        value={formData.mobileNumber} 
                                        onChange={handleChange} 
                                        required 
                                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', boxSizing: 'border-box' }} 
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Delivery Address</label>
                                    <textarea 
                                        name="address" 
                                        value={formData.address} 
                                        onChange={handleChange} 
                                        required 
                                        rows="4"
                                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', boxSizing: 'border-box', fontFamily: 'inherit' }} 
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="btn btn-primary" 
                                    style={{ padding: '1rem', fontSize: '1.1rem', marginTop: '1rem' }}
                                >
                                    Proceed to Pay
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Select Payment Method</h3>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer', background: paymentMethod === 'COD' ? '#f0fdf4' : 'white', borderColor: paymentMethod === 'COD' ? 'var(--primary)' : 'var(--border)' }}>
                                    <input type="radio" name="payment" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} style={{ width: '1.2rem', height: '1.2rem', accentColor: 'var(--primary)' }} />
                                    <span style={{ fontWeight: '500' }}>Cash on Delivery (COD)</span>
                                </label>
                                
                                <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', opacity: 0.6, borderRadius: '8px', cursor: 'not-allowed', background: '#f9fafb' }}>
                                    <input type="radio" name="payment" value="UPI" disabled style={{ width: '1.2rem', height: '1.2rem' }} />
                                    <div>
                                        <span style={{ fontWeight: '500', display: 'block' }}>UPI Address</span>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Coming soon</span>
                                    </div>
                                </label>

                                <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', opacity: 0.6, borderRadius: '8px', cursor: 'not-allowed', background: '#f9fafb' }}>
                                    <input type="radio" name="payment" value="Card" disabled style={{ width: '1.2rem', height: '1.2rem' }} />
                                    <div>
                                        <span style={{ fontWeight: '500', display: 'block' }}>Credit / Debit Card</span>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Coming soon</span>
                                    </div>
                                </label>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" onClick={() => setStep(1)} className="btn btn-outline" style={{ flex: 1, padding: '1rem' }}>Back</button>
                                <button 
                                    type="button" 
                                    onClick={handlePlaceOrder}
                                    className="btn btn-primary" 
                                    disabled={loading || paymentMethod !== 'COD'}
                                    style={{ flex: 2, padding: '1rem', fontSize: '1.1rem', opacity: (loading || paymentMethod !== 'COD') ? 0.7 : 1 }}
                                >
                                    {loading ? 'Processing...' : 'Place Order'}
                                </button>
                            </div>
                        </>
                    )}
                </div>

                <div className="card" style={{ padding: '2rem', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                        {cart.map(item => (
                            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} />
                                    <div>
                                        <h4 style={{ fontWeight: '500' }}>{item.name}</h4>
                                        <p style={{ color: 'var(--text-muted)' }}>Qty: {item.qty}</p>
                                    </div>
                                </div>
                                <span style={{ fontWeight: '600' }}>₹{(item.price * item.qty).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '700', fontSize: '1.25rem', paddingTop: '1rem', borderTop: '2px solid var(--border)' }}>
                        <span>Total to Pay</span>
                        <span style={{ color: 'var(--primary)' }}>₹{total}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
