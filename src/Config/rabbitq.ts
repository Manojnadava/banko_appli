import amqp from 'amqplib';


let channel: amqp.Channel;

export const connectRabbitMQ= async  () : Promise<void> =>{

let connection= await amqp.connect('amqp://localhost:5672');
channel= await connection.createChannel();

await channel.assertQueue('otp-sent_queue',{durable:true});



}

export const sendMessageToQueue=  (queueName: string,data: any) : boolean=>{

    const res= channel.sendToQueue(queueName,
        Buffer.from(JSON.stringify(data)),
        {persistent:true}
    )
    return res
}