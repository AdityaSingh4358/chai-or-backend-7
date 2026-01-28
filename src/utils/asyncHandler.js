const asyncHandler=(requestHandler)=>{
   return (req,res,next)=>{ // return karna jaroori hai yahan 
    Promise.resolve(requestHandler(req,res,next)).
    catch ((err)=> next(err))
   }

}



export {asyncHandler}

// const asyncHandler=()=>{}
// const asyncHandler=(func)=>()=>{}
// const asyncHandler=(func) => async() => {}

// func ko ek or funct mein pass kiya hai 

// const asyncHandler=(fn)=>async(req,res,next)=>{
//       try {
        
//       } catch (error) {
//           res.status(err.code || 500).json({
//              success:false,
//              message: err.message
//           })
        
//       }
// } 

