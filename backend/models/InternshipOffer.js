const mongoose = require('mongoose');

const InternshipOfferSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    requiredSkills: [String],
    company: String,
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('InternshipOffer', InternshipOfferSchema);
