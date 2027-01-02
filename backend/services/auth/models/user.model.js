import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({

    firebaseUid :{
        type : String,
        unique:true

    },
    name:{
        type:String
    } ,
    email:{
        type:String
    },
    avtar :{
        type:String
    }

},{timestamps:true})


const User = mongoose.model("User",userSchema)
export default User

// pehelee schema banaya , then useko use karke model banaya then usko export default kiya
// so apan usko dusre files me use kar paye 