import mongoose from "mongoose" ;
import dotenv from "dotenv" ;

dotenv.config();
const URL=process.env.Mongo_URI ;


    if(!URL) {
    throw new Error('URLis needed')
    }

const connectDB= async()=>{

    try{

      await mongoose.connect(URL, {
        dbName : 'banko_user'
      });
    }
    catch(err) {
        console.log(err)
    }
}


export default connectDB ; 