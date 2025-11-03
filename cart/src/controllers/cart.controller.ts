import type { Request, Response } from "express";
import { cartModel } from "../models/cart.model.js";
import { pulishQueue } from "../broker/broker.js";
import axios from "axios";



export const addItemCart = async (req: Request, res: Response) => {

     const { productId, quantity } = req.body.item[0];
 
     console.log(req.body);
     

    let cart = await cartModel.findOne({ user: req.user?.id });

    if (!cart) {
        cart = new cartModel({ user: req.user?.id, item: [] })
    }



    const exitingItemIndex = cart.item.findIndex(item => item.productId.toString() === productId);




    if (exitingItemIndex >= 0 && cart.item[exitingItemIndex]) {
        cart.item[exitingItemIndex].quantity += quantity
    } else {
        cart.item.push({ productId, quantity })
    }

    await cart.save();


    pulishQueue("SELLER_DASHBOARD_CART_CREATE",cart)

    res.status(200).json({
        message: "item added to cart",
        cart
    })

}

export const getItemCart = async (req: Request, res: Response) => {

    let cart = await cartModel.findOne({ user: req.user?.id });


    const token = req.cookies.token || req.headers.authorization?.split(" ")[1] ;

             
               
                

    if (!cart) {
        cart = new cartModel({ user: req.user?.id, item: [] })
        await cart.save();
    }


      try {

   const product = await Promise.all(cart.item.map(async(items)=>{
               return (await axios.get(`http://localhost:3001/api/products/${items.productId}`,{
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
               })).data.product
   }))

        console.log(product,"products");
        

    res.status(200).json({
        cart,
        total: {
            itemCount: cart.item.length,
            totalQuantity: cart.item.reduce((sum: number, item) => sum + item.quantity, 0)
        } ,
        productDetail : product
    })
     } catch (error) {
         console.log(error);
         
      }

}

export const updateItemcCart = async(req:Request,res:Response)=>{
        
    const {productId} = req.params ;

    const {quantity} = req.body ;

    const cart = await cartModel.findOne({user:req.user?.id}) ;

    if(!cart){
        return res.status(404).json({
             message : "cart not found"
        })
    }

    const exitingItemIndex = cart.item.findIndex(item=>item.productId.toString()===productId)
  
    if(exitingItemIndex < 0) {
        return res.status(404).json({
            message : "item not found"
        })
    }

    if(cart.item[exitingItemIndex]===undefined){
        return
    }

    cart.item[exitingItemIndex].quantity = quantity

      await cart.save()

      res.status(200).json({
        message : "item updated" ,
        cart
      })
} 

export const deleteItemCart = async (req: Request, res: Response) => {
  const { productId } = req.params;

  // Find user's cart
  const cart = await cartModel.findOne({ user: req.user?.id });

  if (!cart) {
    return res.status(404).json({
      message: "Cart not found",
    });
  }

  // Locate item in cart
  const existingItemIndex = cart.item.findIndex(
    (item) => item.productId.toString() === productId
  );

  if (existingItemIndex < 0) {
    return res.status(404).json({
      message: "Item not found in cart",
    });
  }

  // Remove the item
  cart.item.splice(existingItemIndex, 1);

  // Save updated cart
  await cart.save();

  res.status(200).json({
    message: "Item removed from cart",
    cart,
  });
};
