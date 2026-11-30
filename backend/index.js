import dns from "node:dns";
import express from "express";
import mongoose from "mongoose";
import userRouter from "./routers/userRouter.js";
import authenticateUser from "./middlewares/authentication.js";
import productRouter from "./routers/productRouter.js";
import cors from "cors";
import dotenv from "dotenv";
import orderRouter from "./routers/orderRouter.js";
import reviewRouter from "./routers/reviewRouter.js"

dotenv.config();

// Use public DNS so the mongodb+srv lookup works on Railway
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const app = express();

const mongodbURI = process.env.MONGO_URI

mongoose.connect(mongodbURI).then(
    ()=>{
        console.log("connected to mongoDB")
    }
).catch((err)=>{
    console.error("MongoDB connection error:", err.message)
})
app.use(cors())
app.use(express.json())
// call middleware 
app.use (authenticateUser)

/*app.get("/", (req,res)=>{
    console.log(req)
    console.log("get request received.")})
app.post("/", (req,res)=>{
    console.log(req.body)
    console.log("post request received.")
    res.json({
        message: "data recevied."
    })
})
app.delete("/", ()=>{console.log("delete request received.")})
app.put("/", ()=>{console.log("put request received.")})*/

app.use ("/api/users", userRouter)
app.use("/api/products", productRouter)
app.use("/api/orders", orderRouter)
app.use("/api/reviews", reviewRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{console.log(`server is running on port ${PORT}`)});