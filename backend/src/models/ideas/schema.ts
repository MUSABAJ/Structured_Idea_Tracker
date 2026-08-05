import { Schema } from "mongoose";
import { IIdea, ideaMethods, IdeaModel } from "../types.js";
 
export const ideaSchema = new Schema<IIdea,IdeaModel,ideaMethods>({
    owner: {type:Schema.Types.ObjectId, ref:'User', required: true},
    title:{type: String, required: true, trim:true },
    description:{type: String, required: true, trim:true },
    isFavorite:{type: Boolean ,default: false} 
},
    {timestamps: true}
)

