const User = require('../models/user.model');

const createUser=async(req,res)=>{
    try{ 
      const {name,email,password,role,img}=req.body;
      //validation

      // check if user already exist 
      const user=await User.create(req.body);
      res.status(201).json({success:true,message:"User is create succesfully",data:user})
    }catch(error){

    }
}

module.exports={createUser};