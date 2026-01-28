
//require('dotenv').config({path: './env'})
import express from "express"; // express app bana padhenga 
const app = express();


import dotenv from "dotenv"
import connectDB from "./db/index.js";

dotenv.config({ // configure bhii use karna hoga 
   path: './env'
})


connectDB()

.then(() => {
     app.listen(process.env.PORT || 8000, () =>{
       console.log(`Server is running at port : ${process.env.PORT}`);
     })
})

.catch((err)=>{
   console.log("MONGO DB CONNECTION FAILED !!!",err)
})



























/* YE HUMARI FIRST APPROACH HAI COMMIT KARNE KI RE 
//import mongoose from "mongoose";
//import { DB_NAME} from "./constants";
import express from "express"
const app = express()

// kaafi log code ki line mein sabse pehle ;(semicolon) laga dete hain taaki koi agar last lin emein lagana bhul gaya ho to kaam chal jaye
(async()=>{  
       try {
           await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`) // TAKEN FROM .env and constants.js 
           // listen kar raha hai 
           app.on("error",(error) => {
            console.log("ERRR: ", error);
            throw error // kuch nahi ti throw kar diya isko 
           })

           // listen kar diya 
           app.listen(process.env.PORT,() =>{
            console.log(`App is listening on  port ${process.env.PORT}`);

           })
       } catch (error) {
          console.error("ERROR: ",error)
          throw err
        
       }
})()  */