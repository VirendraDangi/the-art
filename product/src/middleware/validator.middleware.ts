import type { NextFunction, Request, Response } from "express";
import {  success, z, ZodType } from "zod";

export const productSchema = z.object({
    title: z
        .string({
            message: "Title is required",
        })
        .trim()
        .min(3, { message: "Title must be at least 3 characters long" }),

    description: z
        .string()
        .trim()
        .max(500, { message: "Description must be 500 characters or less" })
        .optional(),

    
        priceAmount: z.coerce
    .number()
    .positive({ message: "Price must be a positive number" }),

        priceCurrency: z.enum(["USD", "INR"]).default("INR"),


});

export const productValidate = (Schema:ZodType)=>(req:Request,res:Response,next:NextFunction)=>{
        
    const result = Schema.safeParse(req.body) ;

    if(!result.success){
        return res.status(400).json({
            errors : result.error.flatten()
        })
    }

    next()
    

}