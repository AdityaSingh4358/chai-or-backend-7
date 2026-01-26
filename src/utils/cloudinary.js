import {v2 as cloudinary} from "cloudinary"

import fs from "fs"

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret:process.env.CLOUDINARY_API_SECRET,
  // secure_distribution: 'mydomain.com',
  // upload_prefix: 'https://api-eu.cloudinary.com'
});

const uploadCloudinary = async (localfilepath)=>{
   try {
    if(!localfilepath) return null
    // upload teh file on cloudinary 
     const response = await cloudinary.uploader.upload 
     (localfilepath,{
       resource_type:"auto"
     })

     // file ahse been uploaded successfull 
     console.log("file is uploaded on cloudinary",
      response.url);

      return response
     
    
   } catch (error) {
    fs.unlinkSync(localfilepath) // remove the locally saved temporary file as teh upload operation got failed 
    return null;
    
   }
}



cloudinary.v2.uploader
.upload("dog.mp4", {
   
  public_id: "my_dog",
  },
 function(error,result) {console.log(result);});