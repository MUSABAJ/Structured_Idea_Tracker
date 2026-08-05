import mongoose,{InferSchemaType} from "mongoose";
import { ideaSchema } from "./schema.js";

export type Idea = InferSchemaType<typeof ideaSchema>;

export const Idea = mongoose.model('Idea', ideaSchema )