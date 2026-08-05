import { userSchema } from "./schema.js";
import bcrypt from 'bcrypt';
import { userMethods } from "../types.js";
 
userSchema.methods.comparePassword = async function (password:string) {
      if (!this.password) return false;
    return await bcrypt.compare(password, this.password)
    
}
