import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

// app ko use bhi to karna hoga 
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}))

app.use(express.json({limit:"16kb"})) // limit laga  dete hain kaafi baar 

app.use(express.urlencoded({extended: true, limit:"16kb"})) //  to correctly parse data from URLs, including special characters 

app.use(express.static("public")) // kuch asetests ko public mein rakh dete hain 

app.use(cookieParser())

// Routes import 
import userRouter from './routes/user.routes.js';

// routes declaration 
app.use("/api/v1/users",userRouter);  // jab koi user ata hai ton use userregister pe kar dunga 


//http://localhost:8000/api/v2/users/login 
export { app }



// app.js mein 'export { app }' se theek pehle ye daal kar dekho
console.log("Check Routes:");
app._router.stack.forEach((r) => {
  if (r.route && r.route.path) {
    console.log(r.route.path);
  }
});