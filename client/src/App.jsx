import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';

import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import OrderHistory from './pages/OrderHistory';
import LoginPage from './pages/LoginPage';
import ReportIssue from './pages/ReportIssue';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/report-issue" element={<ReportIssue />} />

              {/* Protected Routes */}
              <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
              <Route path="/order-confirmation" element={<ProtectedRoute><OrderConfirmationPage /></ProtectedRoute>} />
              <Route path="/orders" element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
            </Routes>
          </main>
          <footer style={{
            textAlign: 'center',
            padding: '2rem',
            borderTop: '1px solid var(--border)',
            marginTop: '4rem',
            color: 'var(--text-muted)'
          }}>
            <p>&copy; 2026 Earthy Basket. All rights reserved.</p>
          </footer>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
