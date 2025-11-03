export interface JwtUserPayload {
      email : string ,
      username : string ,
      id : string ,
      role : "user" | "seller"
}