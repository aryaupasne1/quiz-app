const mongoose = require('mongoose');
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
   name:{
    type:String,
    required:true
   },
   img:String,
   email:{
     type:String,
     unique:true,
     required:true
   },
   password:{
    type:String,
    required:true
   },
   role:{
     type:String,
     enum:["user","admin"],
     default:"user"
   }
},{timestamps:true});

userSchema.pre("save",async function(){
    try{
      this.password=await bcrypt.hash(this.password,10);
    }catch(error){
        console.log(error);
    }
})

const User = mongoose.model("User",userSchema);

module.exports=User;