const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    getClientStats,
    getFreelancerStats,
    getLatestProposals
} = require("../controllers/dashboardController");

// Client Dashboard Stats
router.get("/client", auth, getClientStats);

// Freelancer Dashboard Stats
router.get("/freelancer", auth, getFreelancerStats);

// Latest Client Proposals
router.get("/client/proposals", auth, getLatestProposals);

module.exports = router;