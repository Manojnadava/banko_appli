import mongoose, {Schema,Document} from "mongoose";

export interface IUser extends Document {
     name : string;
     email : string;
}  // these is to tell what documents we are expecting from mongoose 

const schema=  new Schema<IUser>(
    {
       name : {
        type: String,
        required : true
       },
       email : {
        type: String,
        required:true,
        unique:true
       }
}
)

const User= mongoose.model<IUser>('User',schema);

export default User;