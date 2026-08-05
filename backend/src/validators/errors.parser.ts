import { NextFunction,Request, Response } from 'express';
import {validationResult} from 'express-validator';
 

export const validationRequest = (req:Request, res:Response, next:NextFunction) => {
    const errors = validationResult(req);

    if(!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "validation failed",
            error: errors.array().map((error) => ({
                field: "path" in error? error.path : undefined,
                message: error.msg,
            })),
        });
    }
 next()
}