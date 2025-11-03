import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import type { JwtUserPayload } from "../types/jwtpayload.js";

  

  export const createAuthMiddleware = (roles = ["user"]) => {
  
  
      return function authMiddleware(req: Request, res: Response, next: NextFunction) {
  
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1] ;

         console.log(token);
         
  
          if (!token) {
              return res.status(401).json({
                  messgaew: "unauthorised user "
              })
          }
  
  
          try {
  
              const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtUserPayload
  
               
               if(!roles.includes(decoded.role)){
                  return res.status(403).json({
                      message : "forbidden insufficient permission"
                  })
               }
  
  
               req.user = decoded ;
                
               next()
  
          } catch (error) {
   
               console.log("auth middleware error",error);
               
               
                 return res.status(401).json({ message: "Invalid or malformed token" });
          }
  
  
      }
  
  
  }