import { z} from "zod";
import type { Request,Response,NextFunction } from "express";
import type { ZodTypeAny } from "zod";



export const registerSchema = z.object({
  username: z
    .string({ message: "Username is required" })
    .min(3, "Username must be at least 3 characters"),
  
  email: z
    .string({ message: "Email is required" })
    .min(5, { message: "Please fill in this field." })
    .email({ message: "Please enter a valid email address (Ex: johndoe@domain.com)." }),

  password: z
    .string({ message: "Password is required" })
    .min(6, "Password must be at least 6 characters"),

  fullname: z.object({
    firstname: z.string({ message: "First name is required" }),
    lastname: z.string({ message: "Last name is required" }),
  }),

  role: z.enum(["user", "seller"]).default("user"),


});

export const loginSchema = z.object({
  email: z
    .string()
    .min(5, { message: "Please fill in this field." })
.email({ message: "Please enter a valid email address (Ex: johndoe@domain.com)." }),

password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export const addressSchema = z.object({
    street : z.string().min(3,{message : "minimum 3 length is required"}) ,
    city : z.string() ,
    country : z.string() ,
    zip : z.string().min(3,{message : "minimum 3 length is required"}) ,
    state : z.string()
    
})





export const loginValidate = (schema:ZodTypeAny) => (req:Request, res:Response, next:NextFunction) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten () });
  }
  next();
};

export const registerValidate = (schema:ZodTypeAny) => (req:Request, res:Response, next:NextFunction) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten () });
  }
  next();
};

export const addresValidate = (Schema:ZodTypeAny)=>(req:Request,res:Response,next:NextFunction)=>{
  const result = Schema.safeParse(req.body) ;
 
  if(!result.success){
    return res.status(400).json({errors:result.error.flatten()})
  }
  next() ;
}
