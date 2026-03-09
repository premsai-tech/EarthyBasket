import React, { useState, useEffect } from 'react';
import { fetchUserOrders, cancelOrder } from '../services/api';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OrderHistory = () => {
    const { user, refreshOrderCount } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [successMsg, setSuccessMsg] = useState('');
    const navigate = useNavigate();

    const handleCancelOrder = async (orderId) => {
        if (window.confirm("Are you sure you want to cancel this order?")) {
            try {
                await cancelOrder(orderId);
                setSuccessMsg('Your order has been cancelled successfully.');
                setOrders(orders.map(o => o._id === orderId ? { ...o, orderStatus: 'Cancelled' } : o));
                if (refreshOrderCount && user) {
                    await refreshOrderCount(user._id);
                }
                setTimeout(() => setSuccessMsg(''), 5000); // clear success msg after 5s
            } catch (err) {
                console.error("Cancel order error:", err);
                setError(err.response?.data?.message || 'Failed to cancel order.');
                setTimeout(() => setError(null), 5000); // clear error after 5s
            }
        }
    };

    useEffect(() => {
        const getOrders = async () => {
            try {
                if (!user || !user._id) {
                    setError('User profile not found.');
                    setLoading(false);
                    return;
                }

                const userOrders = await fetchUserOrders(user._id);
                setOrders(userOrders);
            } catch (err) {
                console.error("Error fetching orders:", err);
                setError('Failed to fetch orders. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            getOrders();
        }
    }, [user]);

    if (loading) {
        return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading your orders...</div>;
    }

    if (error) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
                <Link to="/" className="btn btn-primary">Go to Home</Link>
            </div>
        );
    }

    const activeOrders = orders.filter(order => order.orderStatus !== 'Cancelled');
    const cancelledOrders = orders.filter(order => order.orderStatus === 'Cancelled');

    const renderOrderCard = (order) => (
        <div key={order._id} className="card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '0.25rem' }}>Order #{order._id}</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Placed on: {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <span className="badge" style={{ display: 'inline-block', marginBottom: '0.5rem', background: order.orderStatus === 'Placed' ? '#f0fdf4' : (order.orderStatus === 'Cancelled' ? '#fef2f2' : 'var(--primary)'), color: order.orderStatus === 'Placed' ? '#166534' : (order.orderStatus === 'Cancelled' ? '#991b1b' : 'white') }}>
                        {order.orderStatus}
                    </span>
                    <p style={{ fontWeight: '600' }}>Payment: {order.paymentMethod}</p>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                {order.items.map((item, index) => (
                    <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{ 
                                width: '40px', 
                                height: '40px', 
                                borderRadius: '50%', 
                                background: 'var(--primary)', 
                                color: 'white', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                fontSize: '0.9rem'
                            }}>
                                {item.qty}x
                            </div>
                            <span style={{ fontWeight: '500' }}>{item.name}</span>
                        </div>
                        <span>₹{(item.price * item.qty).toFixed(2)}</span>
                    </div>
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '2px dashed var(--border)' }}>
                <div>
                    {(order.orderStatus === 'Placed' || order.orderStatus === 'Processing') && (
                        <button 
                            onClick={() => handleCancelOrder(order._id)}
                            className="btn btn-outline" 
                            style={{ color: '#dc2626', borderColor: '#dc2626', padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                        >
                            Cancel Order
                        </button>
                    )}
                </div>
                <div style={{ fontSize: '1.25rem' }}>
                    <span style={{ marginRight: '1rem' }}>Total Amount:</span>
                    <span style={{ fontWeight: '700', color: 'var(--primary)' }}>₹{order.totalPrice.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <h1 className="section-title">My Orders</h1>

            {successMsg && (
                <div style={{ background: '#dcfce7', color: '#166534', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'center' }}>
                    {successMsg}
                </div>
            )}
            {error && !loading && (
                <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '2rem', textAlign: 'center' }}>
                    {error}
                </div>
            )}

            {orders.length === 0 ? (
                <div className="card" style={{ padding: '4rem', textAlign: 'center' }}>
                    <h2 style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>You have not placed any orders yet.</h2>
                    <Link to="/" className="btn btn-primary">Start Shopping</Link>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
                    <div>
                        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Orders ({activeOrders.length})</h2>
                        {activeOrders.length === 0 ? (
                            <p style={{ color: 'var(--text-muted)' }}>You have no active orders.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                {activeOrders.map(renderOrderCard)}
                            </div>
                        )}
                    </div>
                    
                    {cancelledOrders.length > 0 && (
                        <div>
                            <div style={{ height: '2px', background: 'var(--border)', width: '100%', marginBottom: '2rem' }}></div>
                            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>Cancelled ({cancelledOrders.length})</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                {cancelledOrders.map(renderOrderCard)}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
