import mongoose from 'mongoose';
import { IUser, UserModel } from '../types.js';
import { userSchema } from "./schema.js";

export const User = mongoose.model<IUser, UserModel>('User', userSchema);