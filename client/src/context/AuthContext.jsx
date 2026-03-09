import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchProfile } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [orderCount, setOrderCount] = useState(0);

    const refreshOrderCount = async (userId) => {
        if (!userId) return;
        try {
            const { fetchUserOrders } = await import('../services/api');
            const orders = await fetchUserOrders(userId);
            const activeOrdersCount = orders.filter(order => order.orderStatus !== 'Cancelled').length;
            setOrderCount(activeOrdersCount);
        } catch (error) {
            console.error('Error fetching user orders count:', error);
        }
    };

    const checkAuthStatus = async () => {
        const token = localStorage.getItem('earthybasket_token');
        if (token) {
            try {
                const data = await fetchProfile();
                setUser(data);
            } catch (error) {
                localStorage.removeItem('earthybasket_token');
                setUser(null);
            }
        }
        setLoading(false);
    };

    useEffect(() => {
        checkAuthStatus();
    }, []);

    useEffect(() => {
        if (user && user._id) {
            refreshOrderCount(user._id);
        } else {
            setOrderCount(0);
        }
    }, [user]);

    const login = (userData) => {
        setUser(userData);
        if (userData.token) {
            localStorage.setItem('earthybasket_token', userData.token);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('earthybasket_token');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, checkAuthStatus, orderCount, refreshOrderCount }}>
            {children}
        </AuthContext.Provider>
    );
};
