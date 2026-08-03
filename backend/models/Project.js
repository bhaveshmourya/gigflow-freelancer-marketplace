const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    budget: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    skills: {
        type: [String],
        default: []
    },

    deadline: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["Open", "In Progress", "Completed", "Closed"],
        default: "Open"
    },

    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Project", projectSchema);