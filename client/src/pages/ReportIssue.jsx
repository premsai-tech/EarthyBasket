import React, { useState } from 'react';
import { submitSupportRequest } from '../services/api';

const ReportIssue = () => {
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        orderId: '',
        issueDescription: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccessMessage('');

        try {
            await submitSupportRequest(formData);
            setSuccessMessage('Your issue has been submitted. Our support team will contact you soon.');
            setFormData({ name: '', mobile: '', orderId: '', issueDescription: '' });
        } catch (err) {
            console.error('Error submitting form:', err);
            setError(err.response?.data?.message || 'Failed to submit the issue. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 2rem' }}>
            <h1 className="section-title">Report a Problem / Contact Us</h1>

            <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
                
                {/* Contact Form Section */}
                <div className="card" style={{ padding: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Submit an Issue</h2>
                    
                    {successMessage && (
                        <div style={{ background: '#dcfce7', color: '#166534', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>
                            {successMessage}
                        </div>
                    )}
                    {error && (
                        <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Name</label>
                            <input 
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', boxSizing: 'border-box' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Mobile Number</label>
                            <input 
                                type="text"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', boxSizing: 'border-box' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Order ID (Optional)</label>
                            <input 
                                type="text"
                                name="orderId"
                                value={formData.orderId}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', boxSizing: 'border-box' }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Issue Description</label>
                            <textarea 
                                name="issueDescription"
                                value={formData.issueDescription}
                                onChange={handleChange}
                                required
                                rows="5"
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', boxSizing: 'border-box', fontFamily: 'inherit' }}
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            className="btn btn-primary" 
                            disabled={submitting}
                            style={{ padding: '1rem', fontSize: '1.1rem', marginTop: '1rem', borderRadius: '50px' }}
                        >
                            {submitting ? 'Submitting...' : 'Submit Issue'}
                        </button>
                    </form>
                </div>

                {/* Contact Info Section */}
                <div>
                    <div className="card" style={{ padding: '2rem', height: 'fit-content' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Contact Support</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                            Experiencing an urgent issue or prefer talking directly to our support team? We are here to help you resolve your problem quickly.
                        </p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
                            <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>Phone: <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>8885690870</span></span>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Working hours: 9 AM - 8 PM (Mon-Sun)</span>
                        </div>

                        <a 
                            href="tel:8885690870" 
                            className="btn btn-outline" 
                            style={{ display: 'block', textAlign: 'center', padding: '1rem', borderRadius: '50px', fontSize: '1.1rem' }}
                        >
                            Call Support
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ReportIssue;
