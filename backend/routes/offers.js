const express = require('express');
const router = express.Router();
const InternshipOffer = require('../models/InternshipOffer');
const protect = require('../middleware/authMiddleware');

// Créer une offre (admin)
router.post('/', protect(['admin']), async (req,res)=>{
    const offer = await InternshipOffer.create(req.body);
    res.json(offer);
});

// Lister toutes les offres
router.get('/', protect(), async (req,res)=>{
    const offers = await InternshipOffer.find({ isActive: true });
    res.json(offers);
});

module.exports = router;
