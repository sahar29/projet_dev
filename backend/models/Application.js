const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    offer: { type: mongoose.Schema.Types.ObjectId, ref: 'InternshipOffer', required: true },
    status: { type: String, enum: ['pending','accepted','rejected'], default: 'pending' },
    appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', ApplicationSchema);
