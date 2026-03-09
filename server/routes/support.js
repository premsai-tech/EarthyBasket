const express = require('express');
const router = express.Router();
const SupportRequest = require('../models/SupportRequest');

// POST /api/support/report
router.post('/report', async (req, res) => {
    try {
        const { name, mobile, orderId, issueDescription } = req.body;
        
        if (!name || !mobile || !issueDescription) {
            return res.status(400).json({ message: 'Name, mobile, and issue description are required.' });
        }

        const supportRequest = new SupportRequest({
            name,
            mobile,
            orderId,
            issueDescription
        });

        const createdRequest = await supportRequest.save();
        res.status(201).json(createdRequest);
    } catch (error) {
        console.error('Error saving support request:', error);
        res.status(500).json({ message: 'Failed to submit report. Please try again.' });
    }
});

module.exports = router;
