const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    email:{
        type:String,
        required:[true,"Email is required for creating User"],
        trim:true,
        lowercase:true,
        unique:[true,"Email already exist"],
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'] //this is called regex
    },
    name:{
        type:String,
        required:[true,"Name is required for account creation"]
    },
    password:{
        type:String,
        requied:[true, "Password is required for creating an account"],
        minlength:[6,"Password should contain more than 6 letters"],
        select:false
    }
},{
    timestamps:true
})

userSchema.pre("save", async function(next){
    
})