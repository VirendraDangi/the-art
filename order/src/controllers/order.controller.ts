import axios from "axios";
import type { Request, Response } from "express";
import { oredrModel } from "../model/order.model.js";
import { pulishQueue } from "../broker/broker.js";

interface items {
     productId : string,
     quantity : number ,
     _id : string
}


export const createOderController = async (req: Request, res: Response) => {
  const user = req.user;
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  try {
    // 🧠 Fetch the user and check address
     const userResponse = await axios.get("http://localhost:3000/api/auth/user/me/address", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });


    console.log(userResponse.data);
    

    const addressData = userResponse.data?.address || [];

     

    if (addressData.length === 0) {
      return res.status(400).json({
        message: "Please add your shipping address before placing the order.",
      });
    }

    // ✅ Use the latest address
    const shippingAddress = addressData[addressData.length - 1];

       console.log(shippingAddress,"ship");
       

    // 🛒 Get cart data
    const cartResponse = await axios.get(`http://localhost:3002/api/cart`, {
      headers: { Authorization: `Bearer ${token}` },
    });
         
    console.log(cartResponse.data,"cart");
    

    const products = await Promise.all(
      cartResponse.data.cart.item.map(async (items: any) => {
        return (
          await axios.get(`http://localhost:3001/api/products/${items.productId}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
        ).data.product;
      })
    );
console.log("pro",products);


    let priceAmount = 0;
    const orderItem = cartResponse.data.cart.item.map((items: any) => {
      const product = products.find((p) => p._id === items.productId);
      if (product.stocks < items.quantity) {
        throw new Error(`Product ${product.title} is out of stock`);
      }

      const itemTotal = product.price.amount * items.quantity;
      priceAmount += itemTotal;

      console.log(itemTotal,"i");
      

      return {
        products: items.productId,
        quantity: items.quantity,
        price: {
          amount: itemTotal,
          currency: product.price.currency,
        },
      };
    });

    console.log("c2");
    

    // 🧾 Create order
    const order = await oredrModel.create({
      userId: user?.id,
      item: orderItem,
      status: "PENDING",
      totlaPrice: {
        amount: priceAmount,
        currency: "INR",
      },
      shippingAddress, // ✅ use latest address
    });

    pulishQueue("SELLER_DASHBOARD_ORDER_CREATE", order);

    return res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("createOrder error:", error);
    return res.status(500).json({ message: "Failed to create order." });
  }
};

export const getMyOrderController = async(req:Request,res:Response)=>{
     
     try {
        
           const order = await oredrModel.find({userId:req.user?.id})
              
           const totalOrder = await oredrModel.countDocuments({userId:req.user?.id})
            
           return res.status(201).json({
                 order ,
                 meta : {
                    total : totalOrder
                 }
           })

     } catch (error) {
        console.log("getmyorder",error);
        
         res.status(500).json({
             message : "internal server error"
         })
     }

}

export const getOrderById = async(req:Request,res:Response)=>{
       
       const {id} = req.params  ;
            
             console.log(id);
             

           try {
              
             const order = await oredrModel.findById(id)
                 
               console.log(order,"o");
               
              
              if(!order){
                 return res.status(404).json({
                    message : "order not found"
                 })
              }

              res.status(200).json({
                 order
              })

           } catch (error) {
              console.log("get my order id error",error);
                
              return res.status(500).json({
                 message :"internal server error"
              })
              
           }
      
}

export const cancleOrderById = async(req:Request,res:Response)=>{
      
     const orderID = req.params ;

     const user = req.user ;

     try {
         
        const order = await oredrModel.findById(orderID) ;

        if(!order){
             return res.status(404).json({
                 message : "order not found"
             })
        }

        if(order.status !== "PENDING"){
             return res.status(409).json({
                 message : "order cannot be cancled at this stage"
             })
        }
       
        order.status = "CANCLLED" ;

        await order.save() ;

        res.status(200).json({
             message : "order cancled sucessfully",
             order
        })
         
     } catch (error) {
        console.log("cancle order",error);
        
        return res.status(500).json({
            message : 'internal server error'
        })
        
     }
     
}

export const updateOrderAddress = async(req:Request,res:Response)=>{
          
       const orderId = req.params  ;

        const user = req.user ;

        try {
             
            const order = await oredrModel.findById(orderId) ;

            if(!order){
                return res.status(404).json({
                    message : "order not found"
                })
            }      


             if(order.status !== "PENDING"){
                return res.status(409).json({
                     message : "order address cannot be updated at this stage"
                })
             }
            

             order.shippingAddress = {
                street :req.body.shippingAddress.street ,
                city :req.body.shippingAddress.city ,
                state : req.body.shippingAddress.city,
                zip : req.body.shippingAddress.zip,
                country : req.body.shippingAddress.country
             } ;


             await order.save()
             
             res.status(200).json({
                order
             })

        } catch (error) {
              console.log("updateorder address",error);
              
            return res.status(5000).json({
                 message : "internal server error"
            })
        }

     
}