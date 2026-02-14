const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    coins: { type: Number, default: 0 },
    balance: { type: Number, default: 0 },
    transactions: [{
        type: { type: String, enum: ['earn', 'convert', 'withdraw'] },
        amount: Number,
        description: String,
        timestamp: { type: Date, default: Date.now }
    }]
});

module.exports = mongoose.model('Wallet', walletSchema);
