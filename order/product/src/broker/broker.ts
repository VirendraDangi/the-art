import amqplib, { type Channel, type Connection } from "amqplib" ;

export let channel:Channel ,connection:Connection ;

export const connect = async()=>{
     
     if(connection) return connection ;

     try {

        connection = await amqplib.connect(process.env.RABIT_URL!)
         
        console.log("connected to rabbitmq");

        channel = await connection.createChannel() ;

     } catch (error) {
                
        console.log("rabbitmq connection error",error);
        
     }

}

export const pulishQueue = async(queueName:string,data={})=>{

    if(!channel || !connection) await connect() ;

    await channel.assertQueue(queueName,{
        durable : true
    })

    channel.sendToQueue(queueName,Buffer.from(JSON.stringify(data))) ;

    console.log("message sent to queue",queueName,data);
    
}

export const subcribeToQueue = async(queueName:string,calback:(data:any)=>Promise<void>)=>{
    if(!channel || !connect) await connect() 

        await channel.assertQueue(queueName,{
            durable : true
        })

        channel.consume(queueName,async(msg)=>{
             if(msg!==null){
                const data  = JSON.parse(msg.content.toString()) ;
                await calback(data);
                channel.ack(msg)
             }
        })
}

