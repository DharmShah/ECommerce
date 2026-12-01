import React from "react";
import Link from "next/link";
import BrandLogo, { COMPANY_NAME } from "@/components/BrandLogo";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-slate-200 mt-14 border-t-4 border-sky-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {/* Left: Footer Logo + Company Name */}
                    <div className="flex flex-col items-start">
                        <Link href="/" className="inline-flex items-center bg-white rounded-2xl px-3.5 py-2 shadow-sm">
                            <BrandLogo size="md" showName />
                        </Link>
                        <p className="mt-3 text-xs text-sky-100/80 max-w-xs leading-relaxed">
                            Dedicated exclusively to precision-cut 9H tempered mobile phone glass across all major smartphone brands.
                        </p>
                    </div>

                    {/* Middle column: Policies & Details */}
                    <div>
                        <h4 className="text-sm font-bold text-white mb-3">
                            Policies &amp; Info
                        </h4>
                        <ul className="space-y-2 text-xs text-sky-100/80">
                            <li>
                                <Link href="/?info=terms" className="hover:underline hover:text-white">
                                    Terms &amp; Conditions
                                </Link>
                            </li>
                            <li>
                                <Link href="/?info=privacy" className="hover:underline hover:text-white">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <span className="text-emerald-300 font-medium">
                                    Shipping: Free Delivery on all orders
                                </span>
                            </li>
                            <li>
                                <span className="text-amber-300 font-medium">
                                    Policy: No Exchange once seal opened
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Right column: Phone Brands & Admin */}
                    <div>
                        <h4 className="text-sm font-bold text-white mb-3">
                            Supported Companies
                        </h4>
                        <ul className="space-y-2 text-xs text-sky-100/80">
                            <li>
                                <Link href="/?brand=Apple" className="hover:underline hover:text-white">
                                    Apple iPhone Tempered Glass
                                </Link>
                            </li>
                            <li>
                                <Link href="/?brand=Samsung" className="hover:underline hover:text-white">
                                    Samsung Galaxy Tempered Glass
                                </Link>
                            </li>
                            <li>
                                <Link href="/?brand=OnePlus" className="hover:underline hover:text-white">
                                    OnePlus &amp; Google Pixel Glass
                                </Link>
                            </li>
                            <li>
                                <Link href="/?brand=Xiaomi" className="hover:underline hover:text-white">
                                    Xiaomi &amp; Nothing Glass
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-sky-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-sky-200/70 gap-2">
                    <span>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</span>
                    <span>100% Tempered Mobile Phone Glass Store</span>
                </div>
            </div>
        </footer>
    );
}
