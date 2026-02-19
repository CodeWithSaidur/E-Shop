import dbConnect from "../lib/mongodb";
import { UserModel } from "../infrastructure/models/UserModel";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

async function seed() {
    try {
        await dbConnect();

        const hashedPassword = await bcrypt.hash(process.env.OWNER_PASSWORD || "admin123", 10);
        const email = process.env.OWNER_EMAIL || "owner@eshop.com";


        const existingUser = await UserModel.findOne({ email });

        if (!existingUser) {
            await UserModel.create({
                name: "Shop Owner",
                email,
                password: hashedPassword,
                role: "SHOP_OWNER",
            });
            console.log("✅ Seed complete: Shop Owner created.");
        } else {
            console.log("ℹ️ Seed skipped: Shop Owner already exists.");
        }

        process.exit(0);
    } catch (error) {
        console.error("❌ Seed failed:", error);
        process.exit(1);
    }
}

seed();
