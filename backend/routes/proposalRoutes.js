const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    submitProposal,
    getProjectProposals,
    acceptProposal,
    rejectProposal,
    getMyProposals,
    getLatestProposals
} = require("../controllers/proposalController");
// =====================================
// Submit Proposal
// =====================================

router.post("/", auth, submitProposal);
router.get(
    "/latest/client",
    auth,
    getLatestProposals
);
// =====================================
// Get My Proposals
// =====================================

router.get("/my-proposals", auth, getMyProposals);


// =====================================
// Get All Proposals of One Project
// =====================================

router.get("/:projectId", auth, getProjectProposals);

// =====================================
// Accept Proposal
// =====================================

router.put("/accept/:id", auth, acceptProposal);

// =====================================
// Reject Proposal
// =====================================

router.put("/reject/:id", auth, rejectProposal);


module.exports = router;