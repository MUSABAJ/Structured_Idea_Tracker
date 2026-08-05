import {Schema, InferSchemaType } from "mongoose";

export enum USER_ROLE{'user', 'admin'}

export const userSchema = new Schema({
    username:{type: String, required: true, trim:true , unique:true },
    email:{type: String, required: true, trim:true , unique:true },
    password:{type: String, required: true},
    role:{type: String,enum: Object.values(USER_ROLE),default: USER_ROLE.user} 
},
    {timestamps: true}
)

