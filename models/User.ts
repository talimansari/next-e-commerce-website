import { IUser } from "@/types/user";
import mongoose, { Schema, Document, Model } from "mongoose";



const UserSchema: Schema<IUser & Document> = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});


const User: Model<IUser & Document> = mongoose.models.User || mongoose.model<IUser & Document>("User", UserSchema);


export default User;    