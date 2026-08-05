import { APIError } from "../errors/APIError.js";
import { User } from "../models/users/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateToken } from "../utils/generateToken.js";


export const register = asyncHandler(async (req, res) => {
    const {username, email, password} = req.body;
    const user = await User.create({username, email, password});
    const token = generateToken( user._id, user.username , user.email);

    return res.status(201).json({
        user:{
            id:user._id,
            username:user.username,
            email:user.email
         }, token}); 
})

export const login = asyncHandler(async (req, res) => {
    const {username, password} = req.body;
    const user = await User.findOne({username:username});
    
    if (user &&(await user.comparePassword(user.password))){
        const token = generateToken( user._id, user.username , user.email);
        return res.json({
            user:{
            id:user._id,
            username:user.username,
            email:user.email
         }, token}); 
 
    }else{throw new APIError('Invalid Username or password ', 401);
}
});

export const logout = asyncHandler(async (req, res) => {
    res.json({message: 'Logged out successfully'})
})