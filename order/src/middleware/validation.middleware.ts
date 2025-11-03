import { number, z, type ZodTypeAny } from "zod";
import type { Request, Response, NextFunction } from "express";

export const addressSchema = z.object({
  street: z.string().min(3, { message: "Street must be at least 3 characters long" }),
  city: z.string().min(2, { message: "City is required and must be at least 2 characters long" }),
  state: z.string().min(2, { message: "State is required and must be at least 2 characters long" }),
 zip: number().min(100, { message: "ZIP code must be at least 3 digits" }),
  country: z.string().min(2, { message: "Country is required and must be at least 2 characters long" }),
});




export const addresValidate = (Schema:ZodTypeAny)=>(req:Request,res:Response,next:NextFunction)=>{
  const result = Schema.safeParse(req.body) ;
 
  if(!result.success){
    return res.status(400).json({errors:result.error.flatten()})
  }
  next() ;
}
