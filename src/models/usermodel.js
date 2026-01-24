//import { string } from "i/lib/util"
import mongoose, { Schema } from "mongoose"

import bcrypt from "bcrypt"; // data encrypt karama ke liye inka use karte hain 
import jwt from "jsonwebtoken";


const userSchema= new Schema(
  {
    username:{
      type:String,
      required:true,
      unique: true,
      lowercase:true,
      trim:true,
      index:true

    },
    email:{
        type:String,
        required:true,
        unique: true,
        lowercase:true,
        trim:true,
        // index:true iski need nahi hoti hai 
    },
    fullname:{
        type:String,
        required:true,
        
        trim:true,
        index:true
    },
    avatar:{
          type:String, // cloudinary url
          required:true,
          
    },
    coverImage:{
        type:String, // cloudinary url 
    },
    watchHistory:[
       {
        type: Schema.Types.ObjectId,
        ref: "Video"
       }
    ],  // multiple chizein ho sakti hain 

    password:{
         type:String,
         required: [true,'Password is required']
    },

    refreshToken:{
         type:String
    },

    // {
    //    timestamps: true

    // }

    

 })

  // agar merko operation se pehle kuch karan ahai to 
  userSchema.pre("save",async function (next){ // next to karna hi hoga agli  call ke liye
     if(!this.isModified("password")) return next();
     this.password=bcrypt.hash(this.password,10) // kitne rounds hone like yahan 10 hain 
     next()

    
  })
  // kuch methods banane hain 

  userSchema.methods.isPasswordCorrect=async function (password) {
      // password compare bhi to karna hoga 
      return  await bcrypt.compare(password,this.password) // time lageag isliye await kar do 
    
  }

  // jitne methods chhun add kar sakta hun 

  userSchema.methods.generateAccessToken = function(){
      return jwt.sign(
      {
        _id:this._id,
        email:this.email,
        username:this.username,
        fullname: this.fullname

     },
     process.env.ACCESS_TOKEN_SECRET,
     {
      expiresIn: proces.env.ACCESS_TOKEN_EXPIRY
     }
        
     )
  }

  userSchema.methods.generateRefreshToken = function(){
       return jwt.sign(
      {
        _id:this._id,
        

     },
     process.env.REFRESH_TOKEN_SECRET,
     {
      expiresIn: proces.env.REFRESH_TOKEN_EXPIRY
     }
        
     )
  }

export const User = mongoose.model("User",userSchema)
