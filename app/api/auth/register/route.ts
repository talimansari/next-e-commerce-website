import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";




export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const { name, email, password } = await req.json();
        if (!email || !name || !password) return NextResponse.json({ error: "All fields are required." }, { status: 400 });
        const userExist = await User.findOne({ email });
        if (userExist) return NextResponse.json({ error: "User already exists" }, { status: 400 });
        const hashPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email,
            password: hashPassword
        })
        return NextResponse.json({ message: "User registered", user }, { status: 201 })
    } catch (error) {
        return NextResponse.json({ error: "Server error" }, { status: 500 })
    }
}