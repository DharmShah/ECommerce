import mongoose from "mongoose";

const storeSettingsSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            default: "default",
            unique: true,
        },
        marqueeEnabled: {
            type: Boolean,
            default: true,
        },
        marqueeText: {
            type: String,
            default: "40% Discount on Tempered Glass",
        },
        marqueeBadge: {
            type: String,
            default: "SALEEEE",
        },
    },
    { timestamps: true }
);

const StoreSettings =
    mongoose.models.StoreSettings ||
    mongoose.model("StoreSettings", storeSettingsSchema);

export default StoreSettings;
