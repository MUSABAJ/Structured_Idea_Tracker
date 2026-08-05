import jwt from 'jsonwebtoken';
import {User} from '../models/users/index.js'
import { asyncHandler } from '../utils/asyncHandler.js';
import { config } from '../config/environments.js';

export const auth = asyncHandler(async (req, res, next) => {
    const token = req.cookies.jwt;

    if (!token){
        return res.status(401).json({message: "Not authorized, no token"});
    }
     const decode:any = jwt.verify(token, config.jwt.secret);
     req.user = await User.findById(decode.userId).select('-password');

     if (!req.user) {
         return res.status(401).json({ message: 'Not authorized, token invalid' });
     }

     next();
});
 

export default auth;