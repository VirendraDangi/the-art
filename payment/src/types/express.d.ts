import type { JwtUserPayload } from "./jwtuserPayload.js";

declare global {
     namespace Express {
          interface Request {
                user? : JwtUserPayload
         }
     }
}