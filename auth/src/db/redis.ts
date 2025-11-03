import {Redis} from "ioredis"
 
   console.log("host",process.env.REDIS_HOST as string);
   

export const redis = new Redis({
    host:process.env.REDIS_HOST!,
    port:process.env.REDIS_PORT as unknown as number,
    password:process.env.REDIS_PASSWORD!
})


redis.on("connect",()=>{
    console.log("Redis connected");     
})  

redis.on("error",(err)=>{
    console.log("Redis error",err);     
})
