const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: String, required: false }, // Optional if no auth
    items: [
        {
            name: { type: String, required: true },
            qty: { type: Number, required: true },
            price: { type: Number, required: true },
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        },
    ],
    deliveryAddress: {
        fullName: { type: String, required: true },
        mobileNumber: { type: String, required: true },
        address: { type: String, required: true },
    },
    totalPrice: { type: Number, required: true, default: 0.0 },
    paymentMethod: { type: String, required: true },
    orderStatus: { type: String, enum: ['Placed', 'Processing', 'Delivered', 'Cancelled'], required: true, default: 'Placed' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
