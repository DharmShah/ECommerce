import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";
import AdminHeader from "@/components/admin/AdminHeader";
import db from "@/utils/db";
import Product from "@/models/Product";
import Order from "@/models/Order";
import User from "@/models/User";
import StoreSettings from "@/models/StoreSettings";
import { ensureSeededGlassProducts } from "@/utils/seedGlassProducts";
import {
    DevicePhoneMobileIcon,
    ShoppingBagIcon,
    UsersIcon,
    PlusCircleIcon,
    Squares2X2Icon,
    MegaphoneIcon,
} from "@heroicons/react/24/outline";

export default function Dashboard({
    productCount,
    orderCount,
    userCount,
    initialSettings,
}: {
    productCount: number;
    orderCount: number;
    userCount: number;
    initialSettings: any;
}) {
    const [marqueeEnabled, setMarqueeEnabled] = useState<boolean>(
        initialSettings?.marqueeEnabled ?? true
    );
    const [marqueeText, setMarqueeText] = useState<string>(
        initialSettings?.marqueeText || "40% Discount on Tempered Glass"
    );
    const [marqueeBadge, setMarqueeBadge] = useState<string>(
        initialSettings?.marqueeBadge || "SALEEEE"
    );
    const [savingBanner, setSavingBanner] = useState(false);
    const [bannerNotice, setBannerNotice] = useState("");

    const handleSaveBanner = async (e: React.FormEvent) => {
        e.preventDefault();
        setSavingBanner(true);
        setBannerNotice("");
        try {
            await axios.put("/api/admin/settings", {
                marqueeEnabled,
                marqueeText,
                marqueeBadge,
            });
            setBannerNotice(
                marqueeEnabled
                    ? "Home marquee banner updated!"
                    : "Home marquee banner removed (hidden)."
            );
            setTimeout(() => setBannerNotice(""), 3500);
        } catch (err) {
            console.error(err);
        } finally {
            setSavingBanner(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50/40 via-sky-50/40 to-slate-50">
            <AdminHeader title="Admin Dashboard | GlassShield" />
            <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                        Admin Dashboard
                    </h1>
                    <p className="text-sm text-slate-600 mt-1">
                        Overview of your Tempered Mobile Phone Glass storefront.
                    </p>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="bg-white border-2 border-sky-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm">
                            <DevicePhoneMobileIcon className="w-7 h-7" />
                        </div>
                        <div>
                            <span className="text-xs font-bold uppercase text-sky-700">
                                Phone Models
                            </span>
                            <p className="text-2xl font-black text-slate-900">
                                {productCount}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white border-2 border-emerald-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                            <ShoppingBagIcon className="w-7 h-7" />
                        </div>
                        <div>
                            <span className="text-xs font-bold uppercase text-emerald-700">
                                Total Orders
                            </span>
                            <p className="text-2xl font-black text-slate-900">
                                {orderCount}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white border-2 border-indigo-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-sm">
                            <UsersIcon className="w-7 h-7" />
                        </div>
                        <div>
                            <span className="text-xs font-bold uppercase text-indigo-700">
                                Registered Users
                            </span>
                            <p className="text-2xl font-black text-slate-900">
                                {userCount}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Home Page Discount Marquee Settings */}
                <section className="bg-white border-2 border-orange-200 rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                                <MegaphoneIcon className="w-6 h-6" />
                            </div>
                            <div>
                                <h2 className="text-base font-extrabold text-slate-900">
                                    Home Page Discount Marquee Banner
                                </h2>
                                <p className="text-xs text-slate-500">
                                    Edit the scrolling discount text or turn it off to remove it from the Home Page.
                                </p>
                            </div>
                        </div>

                        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={marqueeEnabled}
                                onChange={(e) => setMarqueeEnabled(e.target.checked)}
                                className="w-4 h-4 accent-orange-500 rounded"
                            />
                            <span
                                className={`text-xs font-bold px-3 py-1 rounded-full ${
                                    marqueeEnabled
                                        ? "bg-emerald-100 text-emerald-800"
                                        : "bg-rose-100 text-rose-700"
                                }`}
                            >
                                {marqueeEnabled ? "Visible on Home Page" : "Removed / Hidden"}
                            </span>
                        </label>
                    </div>

                    <form onSubmit={handleSaveBanner} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                    Discount Message
                                </label>
                                <input
                                    type="text"
                                    value={marqueeText}
                                    onChange={(e) => setMarqueeText(e.target.value)}
                                    disabled={!marqueeEnabled}
                                    placeholder="40% Discount on Tempered Glass"
                                    className="w-full rounded-xl border-2 border-orange-100 px-3.5 py-2 text-sm disabled:bg-slate-100 focus:border-orange-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                    Highlight Badge
                                </label>
                                <input
                                    type="text"
                                    value={marqueeBadge}
                                    onChange={(e) => setMarqueeBadge(e.target.value)}
                                    disabled={!marqueeEnabled}
                                    placeholder="SALEEEE"
                                    className="w-full rounded-xl border-2 border-orange-100 px-3.5 py-2 text-sm disabled:bg-slate-100 focus:border-orange-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            {bannerNotice ? (
                                <span className="text-xs font-bold text-emerald-700">
                                    {bannerNotice}
                                </span>
                            ) : (
                                <span />
                            )}
                            <button
                                type="submit"
                                disabled={savingBanner}
                                className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-2 text-xs font-bold shadow-sm hover:from-orange-600 hover:to-amber-600 disabled:opacity-60 transition"
                            >
                                {savingBanner ? "Saving..." : "Save Banner Settings"}
                            </button>
                        </div>
                    </form>
                </section>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Link
                        href="/admin/dashboard/product"
                        className="bg-white border-2 border-sky-200 rounded-2xl p-6 hover:border-sky-600 hover:shadow-md transition flex items-start gap-4"
                    >
                        <div className="p-3 rounded-xl bg-sky-600 text-white">
                            <Squares2X2Icon className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                Manage Tempered Glass Catalog
                            </h2>
                            <p className="text-xs text-slate-600 mt-1">
                                Search, filter, edit glass variants, update discounts, or remove models.
                            </p>
                        </div>
                    </Link>

                    <Link
                        href="/admin/dashboard/product/create"
                        className="bg-white border-2 border-indigo-200 rounded-2xl p-6 hover:border-indigo-500 hover:shadow-md transition flex items-start gap-4"
                    >
                        <div className="p-3 rounded-xl bg-indigo-600 text-white">
                            <PlusCircleIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                Add New Phone &amp; Glass Types
                            </h2>
                            <p className="text-xs text-slate-600 mt-1">
                                Add one phone model with as many custom glass types and unique images as you want.
                            </p>
                        </div>
                    </Link>
                </div>
            </main>
        </div>
    );
}

export const getServerSideProps = async () => {
    await db.connectDb();
    try {
        await ensureSeededGlassProducts();
        const [productCount, orderCount, userCount, settings] = await Promise.all([
            Product.countDocuments(),
            Order.countDocuments(),
            User.countDocuments(),
            StoreSettings.findOne({ key: "default" }).lean(),
        ]);
        return {
            props: {
                productCount,
                orderCount,
                userCount,
                initialSettings: settings
                    ? JSON.parse(JSON.stringify(settings))
                    : {
                          marqueeEnabled: true,
                          marqueeText: "40% Discount on Tempered Glass",
                          marqueeBadge: "SALEEEE",
                      },
            },
        };
    } finally {
        await db.disconnectDb();
    }
};
