const recipes=require('../model/recipeModel')


exports.getAllRecipeController=async(req,res)=>{
    console.log('inside getAllRecipeControlle');

    try{
        const allRecipes=await recipes.find()
        res.status(200).json(allRecipes)
    }
    catch(err){
        res.status(401).json(err)
    }
}

//get singleRecipe

exports.getSingleRecipeController=async(req,res)=>{
    console.log("inside getSingleRecipeController");

    const{id}=req.params
    try{
        const recipeDetails=await recipes.findById({_id:id})
        res.status(200).json(recipeDetails)
    }catch(err){
        res.status(401).json(err)
    }
    
}

// get relatedRecipe

exports.getRelatedRecipeController=async(req,res)=>{
    console.log("inside getRelatedRecipeController");

    const cuisine =req.query.cuisine
    try{
        const relatedRecipe=await recipes.find({cuisine})
        res.status(200).json(relatedRecipe)
    }catch(err){
        res.status(401).json(err)
    }
    
}

exports.addRecipeController=async(req,res)=>{
    console.log('inside addRecipeController');

    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMintutes,serving,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body


    try{
        const existingRecipe=await recipes.findOne({name})
        if(existingRecipe){
            res.status(406).json('Recipe already exist')
        }
        else{
            const newRecipe=await recipes({name,ingredients,instructions,prepTimeMinutes,cookTimeMintutes,serving,difficulty,cuisine,caloriesPerServing,image,mealType})
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }
    catch(err){
        res.status(401).json(err)
    }
    
}

exports.editRecipeController=async(req,res)=>{
    console.log('inside editRecipeController');

    const {id}=req.params
    const {name,ingredients,instructions,prepTimeMinutes,cookTimeMintutes,serving,difficulty,cuisine,caloriesPerServing,image,mealType}=req.body

    try{
        const result =await recipes.findByIdAndUpdate({_id:id},{name,ingredients,instructions,prepTimeMinutes,cookTimeMintutes,serving,difficulty,cuisine,caloriesPerServing,image,mealType},{new:true})
        res.status(200).json(result)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}

exports.removeRecipeController=async(req,res)=>{
    console.log("inside removeRecipeController");

    const {id}=req.params

    try{
        const deleteRecipe=await recipes.findByIdAndDelete({_id:id})
        res.status(200).json(deleteRecipe)
    }
    catch(err){
        res.status(401).json(err)
    }
    
}