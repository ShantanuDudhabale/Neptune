import express from "express";
import bodyParser from "body-parser";

const app=express();
const port=4000;

app.use(bodyParser.json())
app.use(publi)
app.get('/submit',(req,res)=>{
    res.send("hello World!")
    
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`)
})