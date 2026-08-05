import {body, param} from 'express-validator';
import { APIError } from '../errors/APIError.js';
import { User } from '../models/users/index.js';

const validateRegister = [
    body('username')
    .trim().notEmpty().withMessage("username is required")
    .custom(async (value) => {
        const user = await User.findOne({username:value});
        if (user){
            throw new APIError('Username already Exist', (400))
        }
        return true;
    }),
    body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('please provide a valid email')
    .custom(async (value) => {
        const email = await User.findOne({username:value})
        if (email){
            throw new APIError('The email is already registerd')
        }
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

 module.exports = {
    validateRegister,
    validateId,
    validateIdea,
    validateLogin
 }