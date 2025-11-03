const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
submitPublicEnquiry,
getUnclaimedLeads,
getMyLeads,
claimLead
} = require('../controllers/enquiryController');


// Public submission (no auth)
router.post('/public', submitPublicEnquiry);


// Protected routes below
router.get('/public', auth, getUnclaimedLeads); // fetch unclaimed leads (for counselors)
router.get('/private', auth, getMyLeads); // fetch my claimed leads
router.patch('/:id/claim', auth, claimLead); // claim a lead


module.exports = router;