import { model, Schema } from "mongoose";
import { IUser } from "./auth.interface";



const userSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["ADMIN"],
        default: "ADMIN"
    },
}, {
    versionKey: false,
    timestamps: true
});

export const Auth = model<IUser>('Auth', userSchema);