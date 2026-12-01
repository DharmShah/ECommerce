import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import db from "../../../utils/db";
import User from "../../../models/User";

db.connectDb();

export const authOptions = {
    providers: [
        CredentialsProvider({
            id: "phone-otp",
            name: "Phone OTP",
            credentials: {
                phone: { label: "Mobile Number", type: "text" },
                otp: { label: "OTP", type: "text" },
            },
            async authorize(credentials) {
                await db.connectDb();
                const rawPhone = String(credentials?.phone || "").trim();
                const otp = String(credentials?.otp || "").trim();
                const digits = rawPhone.replace(/\D/g, "");
                const normalizedPhone = rawPhone.startsWith("+")
                    ? rawPhone
                    : `+91 ${digits.slice(-10)}`;

                const user = await User.findOne({ phone: normalizedPhone });
                if (!user) {
                    throw new Error("Please request an OTP first.");
                }
                if (!user.otp || user.otp !== otp) {
                    throw new Error("Invalid OTP. Please check and try again.");
                }
                if (user.otpExpiry && new Date(user.otpExpiry) < new Date()) {
                    throw new Error("OTP has expired. Please request a new one.");
                }

                user.otp = undefined;
                user.otpExpiry = undefined;
                user.phoneVerified = true;
                await user.save();

                return {
                    id: user._id.toString(),
                    name: user.name || normalizedPhone,
                    phone: user.phone,
                    role: user.role || "user",
                    image: user.image,
                };
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.phone = user.phone;
                token.role = user.role || "user";
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.id || token.sub;
                session.user.phone = token.phone || "";
                session.user.role = token.role || "user";
            }
            return session;
        },
    },
    pages: {
        signIn: "/auth/signin",
    },
    session: {
        strategy: "jwt",
    },
    secret: process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || "glassshield-dev-secret-key",
};

export default NextAuth(authOptions);
