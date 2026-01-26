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



export { app }
