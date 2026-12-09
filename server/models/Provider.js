import mongoose from "mongoose";

const providerSchema = new mongoose.Schema({
    name : {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 100,
    },
    companyName : {
        type: String,
        required: true,
        trim: true,
        minLength: 2,
        maxLength: 100,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
    },
    password: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["active", "suspended"],
        default: "active",
    },
    profileImage: {
        type: String,
        default: null,
    },
    refreshToken: {
        type: String,
    }
},
{
    timestamps: true,
});

export default mongoose.model("Provider", providerSchema);