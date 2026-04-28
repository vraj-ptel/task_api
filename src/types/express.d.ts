// src/types/express/index.d.ts

declare global {
  namespace Express {
    interface Request {
      user?:
        | import("mongoose").HydratedDocument<import("../models/User").IUser>
        | null;
    }
  }
}

export {}; // keeps it a module but still allows global augmentation
