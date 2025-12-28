import mongoose from 'mongoose';
import { type } from 'node:os';


const ProductSchema=mongoose.Schema({
    ProductName:{
        type:String,
        
    },
    Price:{
        type:Number,
        required:true
    },
    Image:{
        type:String,
    },
    Category:{
        type:String,
    },
    Description:{
        type:String,
    }
});

export default mongoose.model('ProductSchema',ProductSchema);