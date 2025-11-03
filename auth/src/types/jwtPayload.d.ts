// src/types/jwtPayload.d.ts
export interface JwtUserPayload {
  id: string;
  username: string;
  email: string;
  role: "user" | "seller" ;
}
