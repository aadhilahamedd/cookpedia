const users = require('../model/userModel')
const bcrypt = require('bcrypt')
const jsonwebtoken = require('jsonwebtoken')


exports.registerController = async (req, res) => {
    console.log("inside registerController");


    const { name, email, password } = req.body
    const encryptedPwsd = await bcrypt.hash(password, 10)

    try {

        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json('user already exist')
        }
        else {
            const newUser = new users({ name, email, password: encryptedPwsd})
            await newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch (err) {
        res.status(401).json(err)
    }

}

exports.loginController = async (req,res)=>{
    console.log("inside loginController");

    const {email,password}=req.body

    try{
        const existingUser = await users.findOne({email})
        console.log(existingUser);
        
        if(existingUser){
            const isPswdmatch = await bcrypt.compare(password,existingUser.password)
            console.log(isPswdmatch);
            
            if(isPswdmatch){
            
            const token=jsonwebtoken.sign({userid:existingUser._id},process.env.JWTPASSWORD)
            console.log(token);
            
            
                res.status(200).json({user:existingUser,token})
            }
            else{
                res.status(404).json("invalid email/passowrd")
            }
        }
        else{
             res.status(404).json("invalid email/passowrd")
        }
    }
    catch(err){
        res.status(401).json(err)
    }
    
}

exports.updateUserController=async(req,res)=>{
    console.log('inside updateUserController');

    console.log(req.body);

    const {profileImage}=req.body

    const userId=req.userId

    try{
        const existingUser=await users.findByIdAndUpdate({_id:userId},{profile:profileImage},{new:true})
        console.log(existingUser);
        res.status(200).json(existingUser)
        
    }
    catch(err){
        res.status(401).json(err)
    }
    
}