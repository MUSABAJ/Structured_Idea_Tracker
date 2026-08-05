import mongoose,{InferSchemaType} from "mongoose";
import { ideaSchema } from "./schema.js";

export const Idea = mongoose.model("Idea", ideaSchema);

export type Idea = InferSchemaType<typeof ideaSchema>;