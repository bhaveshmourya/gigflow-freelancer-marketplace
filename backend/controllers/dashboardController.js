const Project = require("../models/Project");
const Proposal = require("../models/Proposal");

// ===========================
// Client Dashboard Stats
// ===========================

const getClientStats = async (req, res) => {

    try {

        // Client ke projects
        const projects = await Project.find({
            client: req.user.id
        });

        const totalProjects = projects.length;

        // Total Budget
        let totalBudget = 0;

        projects.forEach(project => {
            totalBudget += project.budget;
        });

        // Project IDs
        const projectIds = projects.map(project => project._id);

        // Total Proposals
        const totalProposals = await Proposal.countDocuments({
            project: { $in: projectIds }
        });

        res.json({
            success: true,
            stats: {
                totalProjects,
                totalBudget,
                totalProposals,
                rating: 0
            }
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};
// ===========================
// Latest Proposals Feed
// ===========================

const getLatestProposals = async (req, res) => {

    try {

        // Client ke projects
        const projects = await Project.find({
            client: req.user.id
        });

        const projectIds = projects.map(p => p._id);

        const proposals = await Proposal.find({

            project: { $in: projectIds }

        })

        .populate("freelancer", "fullName profileImage")
        .populate("project", "title")

        .sort({ createdAt: -1 })

        .limit(5);

        res.json({

            success: true,

            proposals

        });

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/// ===========================
// Freelancer Dashboard Stats
// ===========================

const getFreelancerStats = async (req, res) => {

    try {

        console.log("Logged User ID:", req.user.id);

        const all = await Proposal.find();

        console.log("All Proposals:", all);

        const proposals = await Proposal.find({
            freelancer: req.user.id
        });

        console.log("Matched Proposals:", proposals);

        const activeBids = proposals.length;

        const accepted = proposals.filter(
            p => p.status === "Accepted"
        );

        let earnings = 0;

        accepted.forEach(p => {
            earnings += p.bidAmount;
        });

        res.json({

            success: true,

            stats: {

                activeBids,

                completedJobs: accepted.length,

                earnings,

                profileViews: 0

            }

        });

    } catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

module.exports = {

    getClientStats,
    getFreelancerStats,
    getLatestProposals

};