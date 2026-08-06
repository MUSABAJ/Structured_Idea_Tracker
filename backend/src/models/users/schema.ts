import bcrypt from 'bcrypt';
import {Schema } from "mongoose";
import { USER_ROLE , IUser, userMethods, UserModel} from "../types.js";


export const userSchema = new Schema<IUser, UserModel, userMethods>({
    username:{type: String, required: true, trim:true , unique:true },
    email:{type: String, required: true, trim:true , unique:true },
    password:{type: String, required: true},
    role:{type: String,enum: Object.values(USER_ROLE),default: USER_ROLE.user} 
},
    {timestamps: true}
)
userSchema.methods.comparePassword = async function (password:string) {
      if (!this.password) return false;
    return await bcrypt.compare(password, this.password)
    
}


userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  
});