import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import { connectDB } from "../config/db.js";
import Admin from "../models/Admin.js";

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        const existingAdmin = await Admin.findOne({
            role: "admin",
        });

        if (existingAdmin) {
            console.log("Admin account alerady exists");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            10
        );

        await Admin.create({
            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL.toLowerCase().trim(),
            password: hashedPassword,
            role: "admin",
        });

        console.log("Admin account created successfully");

        process.exit(0);
    } catch (error) {
        console.error("Failed to create admin");
        console.error(error.message);

        process.exit(1);
    }
};

createAdmin();