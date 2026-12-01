import React, { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";
import axios from "axios";
import BrandLogo, { COMPANY_NAME } from "@/components/BrandLogo";

export default function SignInPage() {
    const router = useRouter();
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [devOtpHint, setDevOtpHint] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setMessage("");
        if (!phone.trim()) {
            setError("Please enter your mobile number.");
            return;
        }
        setLoading(true);
        try {
            const { data } = await axios.post("/api/auth/send-otp", { phone });
            setOtpSent(true);
            setPhone(data.phone || phone);
            setMessage(data.message || "OTP sent successfully.");
            if (data.devOtp) {
                setDevOtpHint(data.devOtp);
            }
        } catch (err: any) {
            setError(err?.response?.data?.message || "Could not send OTP.");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!otp.trim()) {
            setError("Please enter the OTP.");
            return;
        }
        setLoading(true);
        try {
            const res = await signIn("phone-otp", {
                redirect: false,
                phone,
                otp,
            });
            if (res?.error) {
                setError(res.error);
            } else {
                const callbackUrl =
                    typeof router.query.callbackUrl === "string"
                        ? router.query.callbackUrl
                        : "/";
                router.push(callbackUrl);
            }
        } catch (err: any) {
            setError("Verification failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Login | {COMPANY_NAME} Tempered Glass</title>
            </Head>
            <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-50 flex flex-col justify-center items-center px-4 py-10">
                <div className="w-full max-w-3xl bg-white border border-sky-200 rounded-2xl shadow-lg p-6 sm:p-10">
                    {/* Top row: << Back & Centered Login title */}
                    <div className="relative flex items-center justify-center mb-10">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            className="absolute left-0 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-950 transition"
                        >
                            <span aria-hidden="true">&laquo;</span> Back
                        </button>
                        <h1 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-slate-900 to-sky-700 bg-clip-text text-transparent">
                            Login
                        </h1>
                    </div>

                    {/* Split Card matching sketch */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Left side: Company Logo + Company Name */}
                        <div className="flex flex-col items-center justify-center py-6 md:border-r-2 md:border-slate-200">
                            <BrandLogo size="lg" showName />
                            <p className="mt-3 text-xs text-slate-500 text-center max-w-xs">
                                Premium 9H Tempered Mobile Phone Glass. Fast OTP login — no password required.
                            </p>
                        </div>

                        {/* Right side: Phone Number + OTP */}
                        <div className="space-y-5">
                            <form onSubmit={handleSendOtp} className="space-y-2">
                                <label
                                    htmlFor="mo-number"
                                    className="block text-sm font-semibold text-slate-800"
                                >
                                    Mo. Number
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        id="mo-number"
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="+91 9856985458"
                                        className="w-full rounded-full border-2 border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                    />
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="shrink-0 rounded-full bg-slate-900 text-white px-4 py-2.5 text-xs font-semibold hover:bg-slate-800 disabled:opacity-60 transition"
                                    >
                                        {otpSent ? "Resend" : "Send OTP"}
                                    </button>
                                </div>
                            </form>

                            <form onSubmit={handleVerifyOtp} className="space-y-3">
                                <div>
                                    <label
                                        htmlFor="otp-input"
                                        className="block text-sm font-semibold text-slate-800 mb-1.5"
                                    >
                                        OTP
                                    </label>
                                    <input
                                        id="otp-input"
                                        type="text"
                                        inputMode="numeric"
                                        maxLength={6}
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        placeholder="****"
                                        className="w-full rounded-full border-2 border-slate-800 px-4 py-2.5 text-sm font-semibold tracking-widest text-center text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                                    />
                                </div>

                                {devOtpHint && (
                                    <div className="rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2 text-xs text-sky-900">
                                        Demo OTP for verification:{" "}
                                        <span className="font-bold tracking-wider">{devOtpHint}</span>
                                    </div>
                                )}

                                {message && !error && (
                                    <p className="text-xs font-medium text-emerald-700">{message}</p>
                                )}
                                {error && (
                                    <p className="text-xs font-medium text-red-600">{error}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading || !otpSent}
                                    className="w-full rounded-full border-2 border-slate-900 bg-slate-900 text-white py-2.5 text-sm font-semibold hover:bg-slate-800 disabled:opacity-50 transition"
                                >
                                    {loading ? "Verifying..." : "Verify & Login"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
