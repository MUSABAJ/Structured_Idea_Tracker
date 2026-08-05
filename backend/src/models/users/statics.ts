import { userSchema } from "./schema.js";


userSchema.statics.emailExists = async function (email: string) {
    return !!(await this.exists({ email: email.toLowerCase() }));
}
userSchema.statics.usernameExists = async function (username: string) {
    return !!(await this.exists({username: username.toLowerCase(),}));
};