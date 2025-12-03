const saveRecipes=require('../model/savedRecipeModel')

// save recipe

exports.addSaveRecipeController=async(req,res)=>{
    console.log("inside addSaveRecipeController");

    const {recipeId} =req.params
    const {name,image} = req.body
    const userId=req.userId
    console.log(userId);
    
    
    try{
        const exisitingRecipe=await saveRecipes.findOne({recipeId,userId})
        if(exisitingRecipe){
            res.status(406).json("Recipe already in your collection")
        }
        else{
            const newRecipe = new saveRecipes({userId,recipeId,name,Image:image})
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
        
    }catch(err){
        res.status(401).json(err)
    }
    
}

exports.getSaveRecipeController = async (req,res)=>{
    console.log("inside getSaveRecipeController");

    const userId=req.userId
    
    try{
        const result=await saveRecipes.find({userId})

        res.status(200).json(result)
    }
    catch(err){
        res.status(401).json(err)
    }
}