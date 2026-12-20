import mongoose from "mongoose";

const addressSchema = mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        phone: {
            type: Number,
            required: true,
            trim: true,
        },
        address: {
            type: String,
            required: true,
            trim: true,
        },
        city: {
            type: String,
            required: true,
            trim: true,
        },
        state: {
            type: String,
            required: true,
            trim: true,
        },
        pinCode: {
            type: Number,
            required: true,
            trim: true,
        },
    },
    { Timestamp: true }
)

const addressModel = mongoose.model("Address", addressSchema)

export default addressModel