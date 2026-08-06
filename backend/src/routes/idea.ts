import express from 'express';
import { createIdea, deleteIdea, getIdea, getIdeas } from '../controllers/idea.js';
import { validateIdea } from '../validators/user.validator.js';
import { validationRequest } from '../validators/errors.parser.js';
import {authenticateJwt as auth} from '../middlewares/auth.js';

const route = express.Router();

//  get /api/ideas
route.get('/',auth, getIdeas)
route.get('/:id',auth, getIdea)
route.post('/',auth,validateIdea, validationRequest, createIdea)
route.delete('/:id',auth, deleteIdea)

export default route;
