import express from "express";
import dotenv from "dotenv";
import  router  from './src/routes/routes.js';
import {connectDB}  from './src/connection/connection.js'

dotenv.config();

const app=express();
const Port = process.env.PORT;

app.use(express.json());

connectDB();

app.use('/createproduct',router)

app.listen(Port,()=>{
    console.log(`Server is running on the port ${Port}`);
});