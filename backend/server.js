const express=require('express');
const dotenv=require('dotenv').config();
const app=express();
const connectDB=require("./config/db")
const customerRoutes=require("./routers/customerRoutes")
const leadRoutes=require("./routers/leadRoutes")
connectDB();   // <-- YEH IMPORTANT HAI

const cors = require("cors");

app.use(express.json())
app.use(cors());

app.get("/",(req,res)=>{
    res.send("Hello WORLLD")
})
app.use("/api",customerRoutes)
app.use("/api",leadRoutes)
const port=process.env.PORT
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})
