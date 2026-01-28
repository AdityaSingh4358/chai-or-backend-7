import { asyncHandler } from "../utils/asyncHandler.js";

const registerUser=asyncHandler(async(req,res)=>{
   return res.status(200).json({
    message:"ok"
  })
}) // mkethod to bana diya ab routes baanne honge


// export karao 

export{registerUser}