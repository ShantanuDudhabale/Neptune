import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {dirname} from "path";

const __filename= fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
                                           
const port=3000;
const app=express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'view'));

app.use(express.static(path.join(__dirname, 'public')));





app.listen(port,(req,res)=>{
    console.log(`Server is running on the port ${port}.`)
});