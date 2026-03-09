import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, Search, User, Menu } from 'lucide-react';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import SignInModal from './SignInModal';

const Header = () => {
    const { cart } = useCart();
    const cartItemCount = cart.reduce((acc, item) => acc + item.qty, 0);

    const { user, login, logout, orderCount } = useAuth();
    const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleSignIn = (userData) => {
        login(userData);
        setIsSignInModalOpen(false);
    };

    const handleLogout = () => {
        logout();
        setIsDropdownOpen(false);
    };

    return (
        <header className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <ShoppingBag size={28} />
                    <span>Earthy Basket</span>
                </Link>

                <div className="search-bar" style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '50px',
                    border: '1px solid var(--border)',
                    width: '100%',
                    maxWidth: '400px',
                    margin: '0 2rem'
                }}>
                    <Search size={20} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="Search organic goodies..."
                        style={{
                            border: 'none',
                            outline: 'none',
                            marginLeft: '0.5rem',
                            width: '100%',
                            fontSize: '0.95rem'
                        }}
                    />
                </div>

                <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <Link to="/report-issue" style={{ color: 'var(--text-main)', fontWeight: '500', fontSize: '0.95rem', textDecoration: 'none' }}>
                        Report a Problem
                    </Link>
                    <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <ShoppingCart size={24} color="var(--primary)" />
                        {cartItemCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--secondary)',
                                color: 'white',
                                fontSize: '0.7rem',
                                fontWeight: 'bold',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}>{cartItemCount}</span>
                        )}
                    </Link>

                    {user ? (
                        <div style={{ position: 'relative' }}>
                            <button 
                                className="btn btn-outline" 
                                style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <User size={18} />
                                {user.name}
                            </button>

                            {isDropdownOpen && (
                                <div style={{
                                    position: 'absolute',
                                    top: '100%',
                                    right: 0,
                                    marginTop: '0.5rem',
                                    background: 'var(--surface)',
                                    border: '1px solid var(--border)',
                                    borderRadius: 'var(--radius)',
                                    boxShadow: 'var(--shadow-md)',
                                    width: '150px',
                                    zIndex: 10
                                }}>
                                    <Link to="/orders" style={{
                                        display: 'block',
                                        padding: '0.75rem 1rem',
                                        color: 'var(--text-main)',
                                        borderBottom: '1px solid var(--border)'
                                    }} onClick={() => setIsDropdownOpen(false)}>
                                        My Orders ({orderCount})
                                    </Link>
                                    <button 
                                        onClick={handleLogout}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '0.75rem 1rem',
                                            color: 'var(--primary)',
                                            fontWeight: '500'
                                        }}
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <button 
                            className="btn btn-primary" 
                            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                            onClick={() => setIsSignInModalOpen(true)}
                        >
                            Sign In
                        </button>
                    )}
                </nav>
            </div>

            <SignInModal 
                isOpen={isSignInModalOpen} 
                onClose={() => setIsSignInModalOpen(false)} 
                onSignIn={handleSignIn} 
            />
        </header>
    );
};

export default Header;
