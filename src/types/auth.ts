import { Request } from "express";
import { HydratedDocument } from "mongoose";
import { IUser } from "../models/User";

export type AuthRequest = Request & {
  user?: HydratedDocument<IUser> | null;
};