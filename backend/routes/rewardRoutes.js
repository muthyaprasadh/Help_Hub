const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get my rewards
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('helpCoins badges');
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
