const express = require('express');
const router = express.Router();
const Wallet = require('../models/Wallet');
const Withdrawal = require('../models/Withdrawal');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get wallet details
router.get('/', auth, async (req, res) => {
    try {
        const wallet = await Wallet.findOne({ userId: req.user.id });
        res.json(wallet);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Convert coins to balance
router.post('/convert', auth, async (req, res) => {
    try {
        const { amount } = req.body; // amount of coins to convert
        const wallet = await Wallet.findOne({ userId: req.user.id });

        if (wallet.coins < amount) return res.status(400).json({ message: 'Insufficient coins' });

        const conversionRate = 2; // 1 coin = 2 currency units
        const balanceGain = amount * conversionRate;

        wallet.coins -= amount;
        wallet.balance += balanceGain;
        wallet.transactions.push({
            type: 'convert',
            amount: balanceGain,
            description: `Converted ${amount} HelpCoins`
        });
        await wallet.save();

        // Sync with User model if needed (or just use wallet model as source of truth)
        const user = await User.findById(req.user.id);
        user.helpCoins = wallet.coins;
        user.walletBalance = wallet.balance;
        await user.save();

        res.json(wallet);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Withdraw balance (Mock UPI)
router.post('/withdraw', auth, async (req, res) => {
    try {
        const { upiId, amount } = req.body;
        const wallet = await Wallet.findOne({ userId: req.user.id });

        if (wallet.balance < amount) return res.status(400).json({ message: 'Insufficient balance' });

        wallet.balance -= amount;
        wallet.transactions.push({
            type: 'withdraw',
            amount: amount,
            description: `Withdrawal to ${upiId}`
        });
        await wallet.save();

        const withdrawal = new Withdrawal({
            userId: req.user.id,
            upiId,
            amount,
            status: 'pending'
        });
        await withdrawal.save();

        // Mock auto-approval for demo
        setTimeout(async () => {
            withdrawal.status = 'success';
            await withdrawal.save();
        }, 5000);

        res.json({ message: 'Withdrawal requested', withdrawal });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Withdrawal history
router.get('/history', auth, async (req, res) => {
    try {
        const history = await Withdrawal.find({ userId: req.user.id }).sort({ timestamp: -1 });
        res.json(history);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
