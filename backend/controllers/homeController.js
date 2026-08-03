const User = require("../models/User");
const Project = require("../models/Project");
const Proposal = require("../models/Proposal");

const getHomeData = async (req,res)=>{

    try{

        const freelancers = await User.find({
            role:"freelancer"
        })
        .select("fullName skills profileImage")
        .limit(6);

        const latestProjects = await Project.find()
        .populate("client","fullName")
        .sort({createdAt:-1})
        .limit(6);

        const totalFreelancers =
            await User.countDocuments({
                role:"freelancer"
            });

        const totalProjects =
            await Project.countDocuments();

        const completedProjects =
            await Proposal.countDocuments({
                status:"Accepted"
            });

        res.json({

            success:true,

            stats:{
                totalFreelancers,
                totalProjects,
                completedProjects
            },

            freelancers,

            projects:latestProjects

        });

    }

    catch(err){

        res.status(500).json({
            success:false,
            message:err.message
        });

    }

};

module.exports={
    getHomeData
};