import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderConfirmationPage = () => {
    return (
        <div className="container" style={{ padding: '6rem 2rem', textAlign: 'center', maxWidth: '600px' }}>
            <div className="card" style={{ padding: '3rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <CheckCircle size={80} color="var(--primary)" style={{ marginBottom: '1.5rem' }} />
                
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>
                    Thank You!
                </h1>
                
                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: '1.6' }}>
                    Your order has been placed successfully. We'll send you a confirmation with your order details shortly.
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', width: '100%' }}>
                    <Link to="/orders" className="btn btn-outline" style={{ padding: '1rem 2rem', flex: 1 }}>
                        View Orders
                    </Link>
                    <Link to="/" className="btn btn-primary" style={{ padding: '1rem 2rem', flex: 1 }}>
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmationPage;
