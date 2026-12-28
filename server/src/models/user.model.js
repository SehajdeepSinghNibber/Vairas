import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js"

const userSchema = new Schema({
    email : {
        type : String,
        required : true,
        unique : true,
        lowercase : true,
        trim : true,
        minLength : [ 6, "Email must be atleast 6 characters long" ],
        maxLength : [ 50, "Email must not be longer than 50 characters"]
    },
    password : {
        type : String,
        required : true,
        select : false
    }
},{
    timestamps: true
})

userSchema.statics.hashPassword = async function (password) {
    return await bcrypt.hash(password, 10);  
}

userSchema.methods.isValidPassword = async function (password) {
    return await bcrypt.compare(password, this.password);
}

userSchema.methods.generateJWT = async function () {
    return await jwt.sign({email: this.email}, config.JWT_SECRET,{
        expiresIn: "24h"
    });
}

const User = mongoose.model("User",userSchema);

export default User;