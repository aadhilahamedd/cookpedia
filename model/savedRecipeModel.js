const mongoose=require('mongoose')

const savedRecipeSchema=new mongoose.Schema({
    userId:{
        type:String,
        required:true,
    },
    recipeId:{
        type:String,
        required:true,
    },
    name:{
        type:String,
        required:true,
    },
    Image:{
        type:String,
        required:true
    }
})

const saveRecipes=mongoose.model("saveRecipes",savedRecipeSchema)
module.exports=saveRecipes