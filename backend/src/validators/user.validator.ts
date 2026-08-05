import {body, param} from 'express-validator';
import { APIError } from '../errors/APIError.js';
import { User } from '../models/users/index.js';

const validateRegister = [
    body('username')
    .trim().notEmpty().withMessage("username is required")
    .custom(async (value:string) => {
        const user = await User.findOne({username:value.toLocaleLowerCase()});
        if (user){
            throw new APIError('Username already Exist', (400))
        }
        return true;
    }),
    body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('please provide a valid email')
    .custom(async (value:string) => {
        const found = await User.findOne({email:value.toLocaleLowerCase()})
        if (found) throw new APIError('The email is already registerd', 400);
        return true;
        
    }),
    body('password')
        .notEmpty().withMessage('Password is required')
];

const validateLogin = [
    body('username')
        .notEmpty().withMessage('user name is required'),
    
    body('password')
        .notEmpty().withMessage('Password is required')
 ];

 const validateId = [
    param('id')
    .isMongoId().withMessage('invalid ID format'),
 ];

 const validateIdea = [
    body('title')
        .notEmpty().withMessage('title is required'),
    body('description')
        .notEmpty().withMessage(" description can't be empty")
 ];

 export  {
    validateRegister,
    validateId,
    validateIdea,
    validateLogin
 }