import {InferSchemaType} from "mongoose";
import { userSchema } from "./users/schema.js";


export type User = InferSchemaType<typeof userSchema> & userMethods;

export interface userMethods {
    comparePassword(passwordToCheck:string): Promise<boolean>;
}
