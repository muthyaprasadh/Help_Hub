const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const User = require('../models/User');
const Wallet = require('../models/Wallet');
const auth = require('../middleware/auth');

// Create request
router.post('/', auth, async (req, res) => {
    try {
        const { title, category, urgency, description, location } = req.body;
        const request = new Request({
            seeker: req.user.id,
            title,
            category,
            urgency,
            description,
            location
        });
        await request.save();
        res.status(201).json(request);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all requests (nearby logic can be added with GeoJSON)
router.get('/', async (req, res) => {
    try {
        const requests = await Request.find({ status: 'open' }).populate('seeker', 'name');
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get my requests
router.get('/my-requests', auth, async (req, res) => {
    try {
        const requests = await Request.find({ seeker: req.user.id }).populate('acceptedBy', 'name');
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get requests I accepted
router.get('/accepted', auth, async (req, res) => {
    try {
        const requests = await Request.find({ acceptedBy: req.user.id }).populate('seeker', 'name');
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Accept request
router.put('/:id/accept', auth, async (req, res) => {
    try {
        const request = await Request.findById(req.id || req.params.id);
        if (!request) return res.status(404).json({ message: 'Request not found' });
        if (request.status !== 'open') return res.status(400).json({ message: 'Request already accepted or completed' });

        if (request.seeker.toString() === req.user.id) {
            return res.status(400).json({ message: 'You cannot accept your own help request' });
        }

        request.status = 'accepted';
        request.acceptedBy = req.user.id;
        await request.save();
        res.json(request);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Complete request (Two-step verification)
router.put('/:id/complete', auth, async (req, res) => {
    try {
        const request = await Request.findById(req.params.id);
        if (!request) return res.status(404).json({ message: 'Request not found' });

        // Phase 1: Volunteer marks it as finished
        if (request.status === 'accepted' && request.acceptedBy.toString() === req.user.id) {
            request.status = 'pending_completion';
            await request.save();
            return res.json({ message: 'Completion request sent to seeker', request });
        }

        // Phase 2: Seeker confirms and grants rewards
        if (request.status === 'pending_completion' && request.seeker.toString() === req.user.id) {
            request.status = 'completed';
            await request.save();

            // Reward volunteer
            if (request.acceptedBy) {
                const volunteer = await User.findById(request.acceptedBy);
                if (volunteer) {
                    volunteer.helpCoins += 50;
                    if (volunteer.helpCoins >= 100 && !volunteer.badges.includes('Helper')) {
                        volunteer.badges.push('Helper');
                    }
                    await volunteer.save();

                    const wallet = await Wallet.findOne({ userId: request.acceptedBy });
                    if (wallet) {
                        wallet.coins += 50;
                        wallet.transactions.push({
                            type: 'earn',
                            amount: 50,
                            description: `Completed help request: ${request.title}`
                        });
                        await wallet.save();
                    }
                }
            }
            return res.json({ message: 'Reward granted and task completed', request });
        }

        return res.status(403).json({ message: 'Invalid completion action' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
