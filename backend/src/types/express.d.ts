import type { UserDocument } from "../models/types";

declare global {
    namespace Express {
        interface Request {
            user?: UserDocument | null;
        };
        interface User {
      _id: any; // explicitly telling TypeScript your user has an _id
      email: string;
      role?: string;
    }
    }
}

export {};