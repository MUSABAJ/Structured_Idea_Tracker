import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';
import {config} from '../config/environments.js'
import { Response } from 'express';

export const generateToken = ( id:Types.ObjectId, username:string, email:string) =>{
    const token:string = jwt.sign({
        id, username, email}, config.jwt.secret, {expiresIn: "1d"} )
    
        return ({token: token})
    }