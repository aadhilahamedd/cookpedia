const express=require('express')
const router=express.Router()
const recipeController=require("../controller/recipeController")
const testimonyController=require("../controller/testimonyController")
const userController=require('../controller/userController')
const jwtMiddleware = require('../middleware/jwtMiddlewate')
const saveRecipeController=require('../controller/saveRecipeController')
const downloadRecipeController=require('../controller/downloadRecipeController')
const adminController = require('../controller/adminController')

router.get('/all-recipes',recipeController.getAllRecipeController)


router.post('/new-recipes',testimonyController.addTestimonyController)


router.post('/new-register',userController.registerController)


router.post("/login",userController.loginController)


router.put('/update-profile',jwtMiddleware,userController.updateUserController)


router.get("/recipe/:id/view",jwtMiddleware,recipeController.getSingleRecipeController)


router.get("/related-recipe",jwtMiddleware,recipeController.getRelatedRecipeController)


router.post('/save-recipes/:recipeId',jwtMiddleware,saveRecipeController.addSaveRecipeController)


router.get("/get-save-recipe",jwtMiddleware,saveRecipeController.getSaveRecipeController)


router.post("/download-Recipe/:recipeId",jwtMiddleware,downloadRecipeController.addDownloadRecipeController)


router.get("/get-downloaded-recipe",jwtMiddleware,downloadRecipeController.getUserDownloadRecipeController)


router.get('/get-testimonial',testimonyController.getApprovedTestimonialController)

// Admin controller

router.get('/view-all-users',jwtMiddleware,adminController.getAllUserController)

router.get('/view-downloads',jwtMiddleware,adminController.downloadHistoryController)

router.get('view-testimonils',jwtMiddleware,adminController.getAllFeedbackController)

router.put('/update-testimonial/:id',jwtMiddleware,testimonyController.updateStatusController)

router.post('/add-recipe',jwtMiddleware,recipeController.addRecipeController)

router.put('/edit-recipe/:id',jwtMiddleware,recipeController.editRecipeController)

router.delete('/delete-recipe/:id/recipe',jwtMiddleware,recipeController.removeRecipeController)


module.exports=router