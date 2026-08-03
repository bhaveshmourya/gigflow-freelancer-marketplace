const Proposal = require("../models/Proposal");
const Project = require("../models/Project");

// =======================================
// Submit Proposal
// =======================================

const submitProposal = async (req, res) => {
    console.log("Proposal Submit By User:", req.user.id);
    console.log(req.body);

    try {

        const {
            projectId,
            bidAmount,
            deliveryTime,
            coverLetter
        } = req.body;

        // Project exists?

        const project = await Project.findById(projectId);

        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found"
            });

        }

        // Already applied?

        const alreadyApplied = await Proposal.findOne({

            project: projectId,
            freelancer: req.user.id

        });

        if (alreadyApplied) {

            return res.status(400).json({

                success: false,
                message: "You already submitted a proposal."

            });

        }

        const proposal = await Proposal.create({

            project: projectId,
            freelancer: req.user.id,
            bidAmount,
            deliveryTime,
            coverLetter

        });

        res.status(201).json({

            success: true,
            message: "Proposal submitted successfully.",
            proposal

        });

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

// =======================================
// Get All Proposals of One Project
// =======================================

const getProjectProposals = async (req, res) => {

    try {

        const proposals = await Proposal.find({

            project: req.params.projectId

        })

        .populate("freelancer", "fullName email profileImage")

        .sort({ createdAt: -1 });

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

// =======================================
// Accept Proposal
// =======================================

const acceptProposal = async (req, res) => {

    try {

        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {

            return res.status(404).json({

                success: false,
                message: "Proposal not found"

            });

        }

        proposal.status = "Accepted";

        await proposal.save();

        res.json({

            success: true,
            message: "Proposal Accepted"

        });

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};

// =======================================
// Reject Proposal
// =======================================

const rejectProposal = async (req, res) => {

    try {

        const proposal = await Proposal.findById(req.params.id);

        if (!proposal) {

            return res.status(404).json({

                success: false,
                message: "Proposal not found"

            });

        }

        proposal.status = "Rejected";

        await proposal.save();

        res.json({

            success: true,
            message: "Proposal Rejected"

        });

    } catch (err) {

        res.status(500).json({

            success: false,
            message: err.message

        });

    }

};
console.log({
    submitProposal,
    getProjectProposals,
    acceptProposal,
    rejectProposal
});
// =======================================
// Get My Proposals
// =======================================

const getMyProposals = async (req, res) => {

    try {

        const proposals = await Proposal.find({

            freelancer: req.user.id

        })

        .populate("project", "title budget category")

        .sort({ createdAt: -1 });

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
// =======================================
// Latest Proposals for Client Dashboard
// =======================================

const getLatestProposals = async (req, res) => {

    try {

        const projects = await Project.find({
            client: req.user.id
        });

        const projectIds = projects.map(p => p._id);

        const proposals = await Proposal.find({
            project: { $in: projectIds }
        })

        .populate("freelancer", "fullName  email profileImage")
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
module.exports = {

    submitProposal,
    getProjectProposals,
    acceptProposal,
    rejectProposal,
    getMyProposals,
    getLatestProposals

};