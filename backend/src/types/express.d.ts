import type { UserDocument } from "../models/types";

declare global {
    namespace Express {
        interface Request {
            user?: UserDocument | null;
        }
    }
}

export {};