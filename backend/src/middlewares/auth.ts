import jwt from 'jsonwebtoken';
import { User } from '../models/users/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { config } from '../config/environments.js';
import { Response, Request, NextFunction } from 'express';
import type { UserDocument } from '../models/types.js';
import { generateAccessToken } from '../utils/generateToken.js';
import passport from '../config/passport/index.js';

type AuthRequest = Omit<Request, 'user'> & { user?: UserDocument | null };

export const refreshTokensController = async (req: Request, res: Response) => {
    try {
        const refreshToken = req.cookies['refreshToken'];
        if (!refreshToken) return res.status(401).json({ message: "Refresh token missing" });

        const decode = jwt.verify(refreshToken, config.jwt.secret) as {
            id: any;
            email: string;
            username: string;
        };
        generateAccessToken(res, decode.id, decode.username, decode.email);
        return res.status(200).json({ success: true, message: 'Token refreshed successfully' });
    } catch (error) {
        return res.status(403).json({ success: false, message: 'Invalid or expired refresh token' });
    }
};

export const auth = asyncHandler(async (req, res: Response, next: NextFunction) => {
    const token = req.cookies['accessToken'];
    if (!token) return res.status(401).json({ message: "Not authorized, no token" });

    const decode: any = jwt.verify(token, config.jwt.secret);
    const authReq = req as AuthRequest;
    authReq.user = await User.findById(decode.id).select('-password') as UserDocument | null;
    if (!authReq.user) {
        return res.status(401).json({ message: 'Not authorized, access token invalid' });
    }

    next();
});


export const authenticate = passport.authenticate('jwt', {
    session: false,
    failWithError: true, 
});

export const authenticateJwt = (req:Request, res: Response, next: NextFunction) => {
    passport.authenticate('jwt', {session:false}, (err:any, user:any, info:any) => {
        if (err) return next(err);
        if (!user) {
            return res.status(401).json({ 
                error: 'Authentication required. Please provide a valid token.',
                details: info?.message || 'Invalid token'
      }
    );
        }
        
    req.user = user;
    next();
    })(req, res, next)
}


export const login = (req:Request, res: Response, next: NextFunction) => {
    passport.authenticate('local', {session:false}, (err:any, user:any, info:any)=>{
        if (err) return next(err)
        if (!user) return res.status(401).json({message: info?.message || 'Invalid Credentials'})
        req.user = user;
        next();
    })(req, res, next);
};