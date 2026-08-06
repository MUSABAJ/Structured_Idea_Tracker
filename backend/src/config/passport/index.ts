import { localStrategy } from './localStratagy.js';
import {jwtStrategy}  from './jwtStratagy.js';
import passport from 'passport';

passport.use('local', localStrategy)
passport.use('jwt', jwtStrategy)

export default passport