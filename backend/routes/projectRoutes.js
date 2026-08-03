const express = require("express");
const router = express.Router();

const {

    createProject,
    getMyProjects,
    getAllProjects,

    updateProject,
    deleteProject,
    changeStatus

} = require("../controllers/projectController");

const auth = require("../middleware/auth");

// ===============================
// Create Project
// ===============================
router.post("/", auth, createProject);

// ===============================
// Get All Projects (Marketplace)
// ===============================
router.get("/", getAllProjects);

// ===============================
// Get My Projects
// ===============================
router.get("/my-projects", auth, getMyProjects);
// Edit Project
router.put("/:id", auth, updateProject);

// Delete Project
router.delete("/:id", auth, deleteProject);

// Change Status
router.patch("/:id/status", auth, changeStatus);

module.exports = router;