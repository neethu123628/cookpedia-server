const users = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// add user - register

exports.registerController = async(req,res)=>{
    console.log("Inside registerController");
    const {username,email,password}=req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            res.status(406).json("user Already Exist...Please Login...")
        }else{
            const encryptedPassword = await bcrypt.hash(password,10)
            const newUser = new users({
                username,email,password:encryptedPassword,profilePic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }

    }catch(err){
        res.status(401).json(err)

    }
    
}

// login controller
exports.loginController = async(req,res)=>{
    console.log("Inside loginController");
    const {email,password}=req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            let isPasswordMatch = await bcrypt.compare(password,existingUser.password)
            if(isPasswordMatch||password==existingUser.password){
                const token = jwt.sign({userId:existingUser._id},process.env.JWTPASSWORD)
                res.status(200).json({user:existingUser,token})
            }else{
                res.status(404).json("Invalid password....")
            }
        }else{
            res.status(404).json("Invalid email,user doesnt exist ... please register...")
        }

    }catch(err){
        res.status(401).json(err)

    }
    

}

    // edit user - profile pic

exports.editUserController = async(req,res)=>{
    console.log("Inside editUserController");
    const {profilePic} = req.body
    const userId = req.userId
    try{
        const existingUser = await users.findById({_id:userId})
        existingUser.profilePic = profilePic
        await existingUser.save()
        res.status(200).json(existingUser)
      

    }catch(err){
        res.status(401).json(err)

    }
    
}

// get all users 
exports.getAllUserController = async(req,res)=>{
    console.log("Inside getAllUserController");
    try{
        const allUsers = await users.find({"role":"user"})
        res.status(200).json(allUsers)

    }catch(err){
        res.status(500).json(err)

    }
    
}