const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/authMiddleware');

// POST /api/orders
router.post('/', async (req, res) => {
    try {
        const { userId, items, totalPrice, deliveryAddress, paymentMethod, orderStatus } = req.body;
        
        // Validate required fields
        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'No order items provided' });
        }
        if (!deliveryAddress || !deliveryAddress.address || !deliveryAddress.fullName || !deliveryAddress.mobileNumber) {
            return res.status(400).json({ message: 'Delivery address is incomplete' });
        }
        if (!paymentMethod) {
            return res.status(400).json({ message: 'Payment method is required' });
        }

        const newOrder = new Order({
            userId,
            items,
            totalPrice,
            deliveryAddress,
            paymentMethod,
            orderStatus: orderStatus || 'Placed',
        });
        
        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        console.error('Backend Order Creation Error:', error);
        res.status(500).json({ message: 'Failed to create order', error: error.message || error });
    }
});

// GET /api/orders
router.get('/', protect, async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch orders', error });
    }
});

// GET /api/orders/user/:userId
router.get('/user/:userId', protect, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch user orders', error });
    }
});

// PUT /api/orders/:orderId/cancel
router.put('/:orderId/cancel', protect, async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderId);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.orderStatus === 'Delivered') {
            return res.status(400).json({ message: 'Cannot cancel a delivered order' });
        }

        if (order.orderStatus === 'Placed' || order.orderStatus === 'Processing') {
            order.orderStatus = 'Cancelled';
            const updatedOrder = await order.save();
            return res.status(200).json(updatedOrder);
        }

        res.status(400).json({ message: `Cannot cancel order with status: ${order.orderStatus}` });
    } catch (error) {
        console.error('Error cancelling order:', error);
        res.status(500).json({ message: 'Failed to cancel order', error });
    }
});

module.exports = router;
