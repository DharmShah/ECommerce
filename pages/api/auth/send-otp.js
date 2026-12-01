import db from "@/utils/db";
import User from "@/models/User";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const rawPhone = String(req.body?.phone || "").trim();
        const digits = rawPhone.replace(/\D/g, "");
        if (digits.length < 10) {
            return res.status(400).json({ message: "Please enter a valid 10-digit mobile number." });
        }

        const normalizedPhone = rawPhone.startsWith("+") ? rawPhone : `+91 ${digits.slice(-10)}`;
        const otp = String(Math.floor(1000 + Math.random() * 9000));
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        await db.connectDb();

        let user = await User.findOne({ phone: normalizedPhone });
        if (!user) {
            user = await User.create({
                name: `User ${digits.slice(-4)}`,
                phone: normalizedPhone,
                otp,
                otpExpiry,
                role: "user",
            });
        } else {
            user.otp = otp;
            user.otpExpiry = otpExpiry;
            await user.save();
        }

        return res.status(200).json({
            success: true,
            phone: normalizedPhone,
            message: "OTP sent to your mobile number.",
            devOtp: otp,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Failed to send OTP" });
    }
}
