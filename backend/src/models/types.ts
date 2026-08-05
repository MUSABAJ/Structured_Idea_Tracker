import { HydratedDocument, Types,Model} from "mongoose";
import { userSchema } from "./users/schema.js";


 export enum USER_ROLE {
    user = "USER",
    admin = "ADMIN"
 }

 export interface IUser {
    username: string;
    email: string;
    password: string;
    role: USER_ROLE;
 }

export interface userMethods {
    comparePassword(passwordToCheck:string): Promise<boolean>;
}

 export interface UserModel extends Model<IUser, {}, userMethods>{
    emailExists(email: string): Promise<boolean>,
    usernameExists(username: string): Promise<boolean>,
 }

export interface IIdea {
    owner: Types.ObjectId;
    title: string;
    description: string;
    isFavorite: boolean;
}

export interface ideaMethods{ 
        toggleFavorite(ideaId: Types.ObjectId): Promise<void>,

}
export interface IdeaModel extends Model<IIdea, {}, ideaMethods>{
}



export type IdeaDocument = HydratedDocument<IIdea, ideaMethods>;
export type UserDocument = HydratedDocument<IUser, userMethods>;

