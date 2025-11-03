import amqplib, { type Channel, type Connection } from "amqplib" ;


export let channel:Channel , connection:Connection

export const connectRabbit = async()=>{
     
     if(connection)return connection

    try {
        
        connection = await amqplib.connect(process.env.RABIT_URL!)

        console.log("connected to raabbit mq");

        channel = await connection.createChannel()
        

    } catch (error) {
        console.log(error);
        
    }

}


export const publishQueue = async(queueName:string,data={})=>{
  
     if(!channel || !connection) await connectRabbit() ;

     await channel.assertQueue(queueName,{
        durable : true
     })

     channel.sendToQueue(queueName,Buffer.from(JSON.stringify(data))) ;

         console.log("message sent to queue",queueName,data);

}


export const subscribeQueue = async (queueName:string,calback:(data:any)=>Promise<void>) => {
     
     if(!channel || !connection) return await connectRabbit() ;

     channel.assertQueue(queueName,{
        durable:true
     })

     channel.consume(queueName,async(msg)=>{
          
         if(msg !== null){
             const data = JSON.parse(msg.content.toString());
             await calback(data) ;
             channel.ack(msg)
         }
         
     })
     
}