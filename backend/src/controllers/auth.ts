import { APIError } from "../errors/APIError.js";
import { User } from "../models/users/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateAccessToken,generateRefreshToken } from "../utils/generateToken.js";


export const register = asyncHandler(async (req, res) => {
    const {username, email, password} = req.body;
    const user = await User.create({username, email, password});
 
  const accessToken = generateAccessToken(res, user._id, user.username , user.email);
  const refreshToken = generateRefreshToken(res, user._id, user.username , user.email);
    return res.status(201).json({
        user:{
            id:user._id,
            username:user.username,
            email:user.email
         }}); 
})

export const login = asyncHandler(async (req, res) => {
    // const {username, password} = req.body;
    // const user = await User.findOne({username:username});
    
    // if (user &&(await user.comparePassword(password))){
    const user = req.user as any;

  const accessToken = generateAccessToken(res, user._id, user.username , user.email);
  const refreshToken = generateRefreshToken(res, user._id, user.username , user.email);
    return res.json({
            user:{
            id:user._id,
            username:user.username,
            email:user.email
         }}); 
 
    
});

export const logout = asyncHandler(async (req, res) => {
    res.clearCookie('accessToken'); res.clearCookie('refreshToken');
    res.json({message: 'Logged out successfully'})
})