import passport from "passport";
import { Strategy as JwtStrategy, StrategyOptions } from "passport-jwt";
import { Request } from "express";
import { JwtPayload } from "./types.js";
import { config } from "../environments.js";
import { User } from "../../models/users/index.js";

const cookieExtractor = (req:Request):any => {
    if (req && req.cookies){
        const token = req.cookies['accessToken'];
        return token
    }
}
const options:StrategyOptions = {
    jwtFromRequest:cookieExtractor,
    secretOrKey:config.jwt.secret
}

export const jwtStrategy = new JwtStrategy(options, async(jwtPaylod:JwtPayload, done) => {


    try {
        console.log(jwtPaylod);
        const user  = await User.findOne({_id:jwtPaylod.id})
        if (user){
            return done(null, user)
        }else{
            return done (null, false)
        }
    } catch (error) {
        return done(error, false)
    }
})
 