import axios from "axios";
import type { Request, Response } from "express";
import Razorpay from "razorpay";
import { paymentModel } from "../models/payment.model.js";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";
import { publishQueue } from "../broker/broker.js";


const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID as string,
    key_secret: process.env.RAZORPAY_KEY_SECRET as string,
});



export const createPaymentController = async (req: Request, res: Response) => {

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    const { orderID } = req.params;
  
      console.log(orderID , "o");
      

    try {

        const orderResponse = await axios.get(`http://localhost:3003/api/order/${orderID}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
            
        })

          
                

               const totalPrice = orderResponse.data.order.totlaPrice;

               console.log(totalPrice,"tp");
               

     const options = {
      amount: totalPrice.amount * 100, // amount in paise
      currency: "INR",
      receipt: `receipt_${orderID}`,
    };


        // const options = orderResponse.data.order.totlaPrice;

        console.log(options);


        const razorpayOrder = await razorpay.orders.create(options)


        const newPayment = await paymentModel.create({
            orderID: orderID,
            razorpayOrderID: razorpayOrder.id,
            price: {
                amount: razorpayOrder.amount,
                cureency: razorpayOrder.currency
            }
        })


        return res.status(201).json({
            success: true,
            message: "Razorpay order created successfully",
            razorpayOrder,
            payment: newPayment,
        });


    } catch (error: any) {
        console.error("Payment creation failed:", error.message || error);
        return res.status(500).json({
            success: false,
            message: "Payment creation failed",
            error: error.message || error,
        });

    }


}

export const verifyPaymentController = async (req: Request, res: Response) => {

    const { razorpayOrderID, paymentID, signature } = req.body


    if (!razorpayOrderID || !paymentID || !signature) {
        return res.status(400).json({
            success: false,
            message: "Missing required payment verification fields",
        });
    }


    const secret = process.env.RAZORPAY_KEY_SECRET!

    try {

        const isValid = validatePaymentVerification({
            order_id: razorpayOrderID,
            payment_id: paymentID
        }, signature, secret)


        if (!isValid) {
            return res.status(400).json({
                message: "invalid signature"
            })
        }


        const payment = await paymentModel.findOne({ razorpayOrderID, status: "PENDING" });

        if (!payment) {
            return res.status(404).json({
                message: "payment not found"
            })
        }
 
         
            payment.paymentID = paymentID,
            payment.signature = signature,
            payment.status = "COMPLETED"

            await publishQueue("PAYMENT_SUCESS_NOTIFICATION",{
                username : req.user?.username ,
                email : req.user?.email ,
                id : req.user?.id ,
                role : req.user?.role,
                paymentID : paymentID ,
                paymentStatus : "COMPLETED"
            })

            await payment.save()



        return res.status(200).json({
            success: true,
            message: "Payment verified and completed ✅",
            payment,
        });


    } catch (error: any) {
        console.error("verifyPaymentController Error:", error.message || error);
        return res.status(500).json({
            success: false,
            message: "Server error while verifying payment",
            error: error.message || error,
        });

    }



}