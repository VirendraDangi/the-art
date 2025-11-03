import type { JwtUserPayload } from "./jwtpayload.js";

declare global {
     namespace Express {
         interface Request{
             user? : JwtUserPayload
         }
     }
}