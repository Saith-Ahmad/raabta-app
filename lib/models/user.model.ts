import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    id : { type : String, required : true },
    username : { type : String, required : true, unique : true },
    name : { type : String, required : true },
    image: String,
    bio: String,
    threads : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Thread"
        }
    ],
    onboard : {
        type : Boolean,
        default : false 
    },
    communities : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Community"
        }
    ]
})

userSchema.index({ id: 1 });
userSchema.index({ username: 1 });
userSchema.index({ name: 1 });


const User = mongoose.models.User || mongoose.model('User', userSchema);


export default User;