const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
    seeker: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    category: { type: String, enum: ['Medical', 'Grocery', 'Study', 'Emergency', 'Tech Help'], required: true },
    urgency: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
    description: { type: String, required: true },
    location: {
        lat: Number,
        lng: Number,
        address: String
    },
    status: { type: String, enum: ['open', 'accepted', 'pending_completion', 'completed'], default: 'open' },
    acceptedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Request', requestSchema);
