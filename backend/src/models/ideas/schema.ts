import { Schema } from "mongoose";
import { User } from "../users/index.js";
import { required } from "joi";
 
 
export const ideaSchema = new Schema({
    owner: {tyoe:Schema.Types.ObjectId, ref:User, required: true},
    description:{type: String, required: true, trim:true , unique:true },
    isFavorite:{type: Boolean ,default: false} 
},
    {timestamps: true}
)

