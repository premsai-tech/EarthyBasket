import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log('Cart updated:', cart); // Requirement 8
    }, [cart]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const exist = prevCart.find((x) => x._id === product._id);
            if (exist) {
                return prevCart.map((x) =>
                    x._id === product._id ? { ...exist, qty: exist.qty + 1 } : x
                );
            } else {
                return [...prevCart, { ...product, qty: 1 }];
            }
        });
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item._id !== id));
    };

    const updateQty = (id, newQty) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item._id === id ? { ...item, qty: Math.max(1, newQty) } : item
            )
        );
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
