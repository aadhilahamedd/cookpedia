const mongoose=require('mongoose')

const userDownloadRecipeSchema=new mongoose.Schema({
    recipeId:{
        type:String,
        required:true,
    },
    RecipeName:{
        type:String,
        required:true,
    },
    recipeCuisine:{
        type:String,
    },
    userId:{
        type:String,
        required:true,
    },
    recipeImage:{
        type:String,
        required:true
    }

})
const userDownloadRecipes=mongoose.model('userDownloadRecipe',userDownloadRecipeSchema)
module.exports=userDownloadRecipes