import express from 'express';
import connectDB from './Config/db.js';
import { createClient } from 'redis';
import dotenv from 'dotenv'
import userRoutes from  './routes/user.js'

dotenv.config()
const app= express();

app.use(express.json());

app.use('/api/v1/user',userRoutes)

const URL=process.env.REDIS_URL
if(!URL) {
    throw new Error('URLis needed')
    }

export const redisClient = createClient({
    url : URL 
})


redisClient.connect().then(()=>{console.log('Redis connected successfully ')}).catch(err=>{console.log(err)})

connectDB().then(()=>{
    console.log('Database connected successfully');
    app.listen(3000,()=>{
    console.log('Server is running on port 3000');
}

)
} ).catch((err)=>{
    console.log('Database connection failed', err);
}
)




