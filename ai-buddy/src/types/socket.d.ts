import type { jwtUserPload } from "./jwtPayload.js";
declare module "socket.io" {
  interface Socket {
    user?: jwtUserPload;
    token ? : string
  }
}