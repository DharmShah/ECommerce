import mongoose from "mongoose";
// import userImageDefault from "../public/assets/images/user-image-default.jpg";
const { ObjectId } = mongoose.Schema;

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            default: "Customer",
        },
        phone: {
            type: String,
            trim: true,
            unique: true,
            sparse: true,
        },
        otp: {
            type: String,
        },
        otpExpiry: {
            type: Date,
        },
        phoneVerified: {
            type: Boolean,
            default: false,
        },
        email: {
            type: String,
            trim: true,
            unique: true,
            sparse: true,
        },
        password: {
            type: String,
        },
        role: {
            type: String,
            default: "user",
        },
        image: {
            type: String,
            default: "https://i.im.ge/2023/04/25/Lg2cWX.user-image-default.jpg",
        },
        emailVerified: {
            type: Boolean,
            default: false,
        },
        defaultPaymentMethod: {
            type: String,
            default: "",
        },
        address: [
            {
                firstName: {
                    type: String,
                },
                lastName: {
                    type: String,
                },
                phoneNumber: {
                    type: String,
                },
                address1: {
                    type: String,
                },
                address2: {
                    type: String,
                },
                city: {
                    type: String,
                },
                zipCode: {
                    type: String,
                },
                state: {
                    type: String,
                },
                country: {
                    type: String,
                },
                active: {
                    type: Boolean,
                    default: false,
                },
            },
        ],
        whishlist: [
            {
                product: {
                    type: ObjectId,
                    ref: "Product",
                },
                style: {
                    type: String,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
