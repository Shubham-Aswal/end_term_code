import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    name : {
        type : string,
        required : true
    },
    email : { 
        type : string,
        required : true
    },
    password : {
        type : string,
        requried : true
    },
    role : {
        type : string,
        enum : ["user","admin"],
        default : "user"
    }
})

const User = mongoose.model("user",userSchema)

export default User