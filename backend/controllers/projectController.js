const Project = require("../models/Project");

// ===============================
// Create Project
// ===============================
const createProject = async (req, res) => {

    try {

        const {
            title,
            description,
            budget,
            category,
            skills,
            deadline
        } = req.body;

        const project = new Project({

            title,
            description,
            budget,
            category,
            skills,
            deadline,

            client: req.user.id

        });

        await project.save();

        res.status(201).json({
            success: true,
            message: "Project Created Successfully",
            project
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};
// ===============================
// Get My Projects
// ===============================
const getMyProjects = async (req, res) => {

    try {

        const projects = await Project.find({
            client: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            projects
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};
const getAllProjects = async (req, res) => {

    try {

        const projects = await Project
            .find()
            .populate("client", "fullName")
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            projects
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};
// ===============================
// Edit Project
// ===============================
const updateProject = async (req, res) => {

    try {

        const project = await Project.findOne({
            _id: req.params.id,
            client: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        Object.assign(project, req.body);

        await project.save();

        res.json({
            success: true,
            message: "Project Updated Successfully",
            project
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// ===============================
// Delete Project
// ===============================
const deleteProject = async (req, res) => {

    try {

        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            client: req.user.id
        });

        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found"
            });

        }

        res.json({
            success: true,
            message: "Project Deleted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// ===============================
// Change Status
// ===============================
const changeStatus = async (req, res) => {

    try {

        const project = await Project.findOne({
            _id: req.params.id,
            client: req.user.id
        });

        if (!project) {

            return res.status(404).json({
                success: false,
                message: "Project not found"
            });

        }

        project.status = req.body.status;

        await project.save();

        res.json({
            success: true,
            message: "Status Updated Successfully",
            project
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {

    createProject,
    getMyProjects,
    getAllProjects,

    updateProject,
    deleteProject,
    changeStatus

};