import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import axios from "axios";
import AdminHeader from "@/components/admin/AdminHeader";
import GlassVariantEditor, {
    GlassVariantItem,
} from "@/components/admin/GlassVariantEditor";

const COMPANY_SUGGESTIONS = [
    "Apple",
    "Samsung",
    "OnePlus",
    "Google",
    "Xiaomi",
    "Nothing",
    "Vivo",
    "Realme",
];

export default function CreateTemperedGlassPage() {
    const router = useRouter();
    const [brand, setBrand] = useState("Apple");
    const [phoneModel, setPhoneModel] = useState("");
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [shipping, setShipping] = useState("0");
    const [exchangePolicy, setExchangePolicy] = useState("No Exchange");
    const [variants, setVariants] = useState<GlassVariantItem[]>([
        {
            glassType: "Clear 9H HD",
            price: "10.00",
            discount: "40",
            qty: "50",
            fitSize: "Edge-to-Edge",
            images: ["/images/glass/clear-9h.svg"],
        },
    ]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!brand.trim() || !phoneModel.trim()) {
            setError("Please enter both Mobile Company and Phone Model.");
            return;
        }
        setLoading(true);
        try {
            const payload = {
                brand,
                phoneModel,
                name: name.trim() || `${brand} ${phoneModel} Tempered Glass`,
                description,
                shipping: Number(shipping) || 0,
                exchangePolicy,
                variants: variants.map((v) => ({
                    glassType: v.glassType,
                    price: Number(v.price) || 10,
                    discount: Number(v.discount) || 0,
                    qty: Number(v.qty) || 25,
                    fitSize: v.fitSize,
                    images:
                        v.images && v.images.length > 0
                            ? v.images
                            : ["/images/glass/clear-9h.svg"],
                })),
            };
            await axios.post("/api/admin/glass-product", payload);
            router.push("/admin/dashboard/product");
        } catch (err: any) {
            setError(err?.response?.data?.message || "Failed to save product.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50/40 via-sky-50/40 to-slate-50">
            <AdminHeader title="Admin: Add Tempered Glass | GlassShield" />
            <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div>
                        <h1 className="text-2xl font-extrabold text-slate-900">
                            Add Mobile Phone Tempered Glass
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                            One model, many glass types — enter the phone model, add custom glass types, and upload images for each.
                        </p>
                    </div>
                    <Link
                        href="/admin/dashboard/product"
                        className="rounded-full border-2 border-sky-200 bg-white px-4 py-1.5 text-xs font-bold text-sky-900 hover:bg-sky-600 hover:text-white transition"
                    >
                        Back to Catalog
                    </Link>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-sky-200 shadow-sm rounded-2xl p-6 space-y-6"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                Mobile Company (Brand)
                            </label>
                            <input
                                list="company-list"
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                placeholder="e.g. Apple, Samsung, OnePlus"
                                required
                                className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                            />
                            <datalist id="company-list">
                                {COMPANY_SUGGESTIONS.map((c) => (
                                    <option key={c} value={c} />
                                ))}
                            </datalist>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                Mobile Phone Model
                            </label>
                            <input
                                type="text"
                                value={phoneModel}
                                onChange={(e) => setPhoneModel(e.target.value)}
                                placeholder="e.g. iPhone 11, Samsung S25 Ultra"
                                required
                                className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                Shipping Fee ($)
                            </label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={shipping}
                                onChange={(e) => setShipping(e.target.value)}
                                className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                            />
                            <span className="text-[11px] text-emerald-700 font-medium">
                                0 = Free Delivery
                            </span>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                Exchange / Return Policy
                            </label>
                            <input
                                type="text"
                                value={exchangePolicy}
                                onChange={(e) => setExchangePolicy(e.target.value)}
                                placeholder="No Exchange"
                                className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                            Custom Product Title (Optional)
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={`${brand || "Brand"} ${phoneModel || "Phone Model"} Tempered Glass`}
                            className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                            Description
                        </label>
                        <textarea
                            rows={2}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="9H tempered glass with oleophobic coating and bubble-free installation kit..."
                            className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                        />
                    </div>

                    <GlassVariantEditor variants={variants} setVariants={setVariants} />

                    {error && (
                        <p className="text-xs font-semibold text-rose-600">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3 text-sm font-bold shadow-md hover:from-orange-600 hover:to-amber-600 disabled:opacity-60 transition"
                    >
                        {loading ? "Saving Tempered Glass..." : "Save Mobile Tempered Glass"}
                    </button>
                </form>
            </main>
        </div>
    );
}
