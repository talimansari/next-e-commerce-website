import mongoose from "mongoose";


const MONGODB_URI: string = process.env.MONGODB_URI!;


if (!MONGODB_URI) throw new Error("Please define MONGODB_URI in .env.local");

let isConnected = false;


export const connectDB = async () => {
    if (isConnected) return;
    try {
        await mongoose.connect(MONGODB_URI);
        isConnected = true;
        console.log("MONGO DB Connected");
    } catch (error) {
        console.error("MONGO DB connection :", error);
        throw error
    }
}

