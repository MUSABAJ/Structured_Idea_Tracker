import passport from "passport";
import { Strategy as LocalStrategy, IStrategyOptions } from 'passport-local';
import { User } from "../../models/users/index.js";
 

const options:IStrategyOptions = {
    usernameField :'username',
    passwordField: 'password',
    session: false,
}

export const localStrategy = new LocalStrategy(options, async(username, password, done) => {
    try {
        const user = await User.findOne({username}).select('+password');
        if (!user) return done (null, false,{message: 'invalid credetials'})
        
        if (await(!user.comparePassword(password))) return done(null, false, {message:'invalid credentials'})

        return done(null, user)
    } catch (error) {
        return done(error);
    }
})

