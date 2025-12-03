const users = require('../model/userModel')
const testimonials = require('../model/testimonyModel')
const downloadRecipes = require('../model/downloadRecipeModel')

exports.getAllUserController = async (req, res) => {
    console.log("inside getAllUserController");

    try {
        const result = await users.find({ userType: "user" })
        res.status(200).json(result)
    }
    catch (err) {
        res.status(401).json(err)
    }
}

exports.downloadHistoryController=async (req,res)=>{
    console.log("inside downloadHistoryController");

    try{
        const result=await downloadRecipes.find()
        res.status(200).json(result)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}

exports.getAllFeedbackController=async(req,res)=>{
    console.log("inside getAllFeedbackController");

    try{
        const result=await testimonials.find()
        res.status(200).json(result)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}