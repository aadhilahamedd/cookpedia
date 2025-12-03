const downloadRecipes=require('../model/downloadRecipeModel')
const userDownloadRecipes=require('../model/userDownloadRecipeModel')

exports.addDownloadRecipeController=async(req,res)=>{
    console.log('inside addDownloadRecipeController');

    const {recipeId}=req.params
    const {name,image,cuisine}=req.body
    const userId=req.userId
    console.log(userId);
    
    
    try{
        const existingUserRecipe=await userDownloadRecipes.findOne({recipeId,userId})
        const existingRecipe=await downloadRecipes.findOne({recipeId})
        if(!existingUserRecipe){
            const newRecipe=new userDownloadRecipes({recipeId,RecipeName:name,recipeImage:image,userId})
            await newRecipe.save()
        }
        if(existingRecipe){
            existingRecipe.count++
            await existingRecipe.save()

        }
        else{
            const newDownloadrecipe=new downloadRecipes({recipeId,RecipeName:name,recipeCuisine:cuisine,count:1})
            await newDownloadrecipe.save()
            res.status(200).json(newDownloadrecipe)
        }
    }
    catch(err){
        res.status(401).json(err)
    }
}

exports.getUserDownloadRecipeController=async(req,res)=>{
    console.log("inside getUserDownloadRecipeController");

    const userId=req.userId

    try{    
        const result=await userDownloadRecipes.find({userId})
        res.status(200).json(result)

    }
    catch(err){
        res.status(401).json(err)
    }
    
}