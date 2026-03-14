import {tryCatch} from '../Config/TryCatch.js'
import { redisClient } from '../index.js';
import { sendMessageToQueue } from '../Config/rabbitq.js';


export const loginUser= tryCatch( async (req,res)=>{
    
    const {email}=req.body;

    if(!email){
        res.status(400).json({
            message : 'email is required'
        })
    }

    const ratelimitkey= `otp:ratelimit:${email}`;
    const ratelimit= await redisClient.get(ratelimitkey);
    if(ratelimit){
        res.status(429).json({
            message : 'Too many request at a time try after 2 min'
        })
    }
    const otp= Math.floor(100000 + Math.random()*900000).toString();
    redisClient.set(`otp:${email}`,otp,{
    EX: 300
    })
    redisClient.set(ratelimitkey,'true',{
        EX: 120
    })

    res.status(200).json({
        message: 'otp sentto your registerd mail successfully'
    })

    const rabbitq_data= {
        to : email,
        subject : `Your otp is ${otp}`,
        text : 'Please use this otp in 5 mins'
    }
     sendMessageToQueue('otp-sent_queue',rabbitq_data)
     
})
