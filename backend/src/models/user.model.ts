import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
    name?: string;
    email: string;
    password?: string;

    isVerified: boolean;
    otp?: string;
    otpExpiresAt?: Date;

    emailVerifiedAt?: Date;

    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        name: { type: String },

        email: { type: String, required: true, unique: true },

        password: { type: String },

        isVerified: { type: Boolean, default: false },

        otp: { type: String },
        otpExpiresAt: { type: Date },

        emailVerifiedAt: { type: Date },
    },
    { timestamps: true }
);

export const User: Model<IUser> = mongoose.models.User ||
    mongoose.model<IUser>("User", UserSchema);
