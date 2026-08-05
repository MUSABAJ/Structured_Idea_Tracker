import {userMethods,} from '../types.js'
import { userSchema } from "./schema.js";
import mongoose, {InferSchemaType} from 'mongoose';



export type User = InferSchemaType<typeof userSchema> & userMethods
export const User =  mongoose.model('User', userSchema)