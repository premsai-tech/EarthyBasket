const mongoose = require('mongoose');

const supportRequestSchema = new mongoose.Schema({
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    orderId: { type: String, required: false },
    issueDescription: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('SupportRequest', supportRequestSchema);
