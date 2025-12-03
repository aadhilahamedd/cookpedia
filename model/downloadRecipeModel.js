const mongoose=require('mongoose')

const downloadRecipeSchema=new mongoose.Schema({
    recipeId:{
        type:String,
        required:true,
    },
    name:{
        type:String,
        
    },
    recipeCuisine:{
        type:String,
        
    },
    count:{
        type:Number,
        required:true
    }

    
})
const downloadRecipes=mongoose.model('downloadRecipe',downloadRecipeSchema)
module.exports=downloadRecipes