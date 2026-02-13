const mongoose = require('mongoose');

const StudentProfileSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skills: [String],
    cvUrl: String,
    education: String
});

module.exports = mongoose.model('StudentProfile', StudentProfileSchema);