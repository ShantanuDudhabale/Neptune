import { ProductSchema } from "./models/model"

export const createProduct=async(req,res)=>{
    try{
    const {ProductName, Price, Image, Category, Description}=req.body;

    // if(!ProductName || !Price){
    //     return res.status(400).json{
    //         message: "Name, price and category are required";
    //     }
    // }

    const Product=await Product.Create({ProductName, Price, Image, Category, Description});

     res.status(201).json({
      success: true,
      message: "Product created successfully",
      product
    });
  }catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
