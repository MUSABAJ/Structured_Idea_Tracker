import express from 'express';
import { login, logout, register} from '../controllers/auth.js';
import {refreshTokensController, login as passportLogin} from '../middlewares/auth.js'
import { validateLogin, validateRegister } from '../validators/user.validator.js';
import { validationRequest } from '../validators/errors.parser.js';
const route = express.Router();

route.post('/refresh', refreshTokensController);
route.post('/signup', validateRegister, validationRequest, register)
route.post('/login',validateLogin, validationRequest,passportLogin, login)
route.post('/logout', logout)

export default route