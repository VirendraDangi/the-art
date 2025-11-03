import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import z, {ZodType } from "zod"

export const cartSchema = z.object({
  item: z
    .array(
      z.object({
        productId: z
          .string()
          .refine((val) => mongoose.Types.ObjectId.isValid(val), {
            message: "Invalid productId",
          }),
        quantity: z
          .number({
            message: "Quantity must be a number",
          })
          .min(1, "Quantity must be at least 1"),
      })
    )
    .nonempty("At least one item is required"),
});



export const cartValidate = (Schema:ZodType)=>(req:Request,res:Response,next:NextFunction)=>{
      
        const result = Schema.safeParse(req.body)

        if(!result.success){
             return res.status(400).json({
                errors : result.error.flatten()
             })
        }
  
        next()

}