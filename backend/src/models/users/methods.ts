import { userSchema } from "./schema.js";
import bcrypt from 'bcryptjs';

userSchema.pre('save', async function(){
    if(!this.isModified('password')) return;
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt)
})

userSchema.methods.matchPassword = async function (password:string) {
    return await bcrypt.compare(password, this.password)
    
}

userSchema.statics.emailExists = async function (email: string) {
    const result =  await this.findOne({email: email.toLowerCase()});
    return result? true:false;
}

userSchema.statics.usernameExists = async function (username: string) {
    const result =  await this.findOne({username: username.toLocaleLowerCase()});
    return result? true:false;
}