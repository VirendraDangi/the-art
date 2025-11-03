import { Server } from "socket.io";
import type { Server as HTTPServer } from "http";
import cookie from "cookie"
import jwt from "jsonwebtoken"
import type { JwtUserPayload } from "../types/jwtPayload.js";
import { agent } from "../agent/agent.js";


export const initSocketServer = (httpServer:HTTPServer)=>{

    const io = new Server(httpServer,{
        cors: {
      origin: "http://localhost:5173", // your frontend URL
      methods: ["GET", "POST"],
      credentials: true,
    },
    })
 
     
     io.use(async(socket,next)=>{
            
       const cookies = cookie.parse(socket.handshake.headers.cookie || "") ;
        
       const token = cookies.token;

       if(!token){
          next(new Error("Authentication error : No token"))
       }

       if(!token) return
              
       try {
         
         const decoded = jwt.verify(token,process.env.JWT_SECRET!) as JwtUserPayload

          socket.user = decoded 

          socket.token = token 

          next()

       } catch (error) {
         console.log("socket middleware error",error);
          
       }

     })
 


    io.on("connection",(socket)=>{
           
         console.log("a user connected");
          
          console.log(socket.user);

        
          

        socket.on("message",async (data)=>{

           console.log("Message received:", data);
    console.log("Socket token:", socket.token ? `${socket.token.substring(0, 20)}...` : "NO TOKEN");
            
              
          const agentResponse = await agent.invoke({
            messages : [
              {
                role : "user",
                content : data
              }
            ]
          },{
            metadata :{
              token : socket.token
            }
            
            
          })

        
             console.log("Agent response messages count:", agentResponse.messages.length);
          
        
          const lastMessage = agentResponse.messages[agentResponse.messages.length-1]

           socket.emit("message",lastMessage?.content)

        })
          
         
    })
}