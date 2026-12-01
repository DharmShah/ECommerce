import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import axios from "axios";
import AdminHeader from "@/components/admin/AdminHeader";
import GlassVariantEditor, {
    GlassVariantItem,
} from "@/components/admin/GlassVariantEditor";
import db from "@/utils/db";
import Product from "@/models/Product";

export default function EditTemperedGlassPage({ product }: { product: any }) {
    const router = useRouter();
    const [brand, setBrand] = useState(product?.brand || "");
    const [phoneModel, setPhoneModel] = useState(product?.phoneModel || "");
    const [name, setName] = useState(product?.name || "");
    const [description, setDescription] = useState(product?.description || "");
    const [shipping, setShipping] = useState(String(product?.shipping ?? 0));
    const [exchangePolicy, setExchangePolicy] = useState(
        product?.exchangePolicy || "No Exchange"
    );
    const [variants, setVariants] = useState<GlassVariantItem[]>(
        (product?.subProducts || []).map((sp: any) => ({
            glassType: sp.glassType || "Clear 9H HD",
            sku: sp.sku || "",
            price: String(sp.sizes?.[0]?.price ?? 10),
            discount: String(sp.discount ?? 0),
            qty: String(sp.sizes?.[0]?.qty ?? 25),
            fitSize: sp.sizes?.[0]?.size || "Edge-to-Edge",
            images: (sp.images || []).map(
                (img: any) => img?.url || img || "/images/glass/clear-9h.svg"
            ),
        }))
    );
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col bg-slate-50">
                <AdminHeader title="Product Not Found | Admin" />
                <main className="flex-1 flex items-center justify-center p-8">
                    <div className="bg-white border border-sky-200 rounded-2xl p-8 text-center">
                        <p className="font-bold text-slate-900">Product not found.</p>
                        <Link
                            href="/admin/dashboard/product"
                            className="mt-4 inline-block rounded-full bg-sky-600 text-white px-5 py-2 text-xs font-bold"
                        >
                            Back to Catalog
                        </Link>
                    </div>
                </main>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            await axios.put("/api/admin/glass-product", {
                id: product._id,
                brand,
                phoneModel,
                name,
                description,
                shipping: Number(shipping) || 0,
                exchangePolicy,
                variants: variants.map((v) => ({
                    glassType: v.glassType,
                    sku: v.sku,
                    price: Number(v.price) || 10,
                    discount: Number(v.discount) || 0,
                    qty: Number(v.qty) || 25,
                    fitSize: v.fitSize,
                    images:
                        v.images && v.images.length > 0
                            ? v.images
                            : ["/images/glass/clear-9h.svg"],
                })),
            });
            router.push("/admin/dashboard/product");
        } catch (err: any) {
            setError(err?.response?.data?.message || "Failed to update product.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50/40 via-sky-50/40 to-slate-50">
            <AdminHeader title={`Edit ${product.phoneModel || product.name} | Admin`} />
            <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                    <div>
                        <h1 className="text-2xl font-extrabold text-slate-900">
                            Edit Phone &amp; Tempered Glass Types
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                            Update pricing, discounts, stock, or add more glass types and images for {product.brand} {product.phoneModel}.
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
                                type="text"
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                required
                                className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                Mobile Phone Model
                            </label>
                            <input
                                type="text"
                                value={phoneModel}
                                onChange={(e) => setPhoneModel(e.target.value)}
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
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                                Exchange Policy
                            </label>
                            <input
                                type="text"
                                value={exchangePolicy}
                                onChange={(e) => setExchangePolicy(e.target.value)}
                                className="w-full rounded-xl border-2 border-sky-100 px-3.5 py-2 text-sm focus:border-sky-600 focus:outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-slate-700 mb-1.5">
                            Product Title
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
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
                        className="w-full rounded-full bg-gradient-to-r from-sky-600 to-blue-700 text-white py-3 text-sm font-bold shadow-sm hover:from-sky-700 hover:to-blue-800 disabled:opacity-60 transition"
                    >
                        {loading ? "Saving Changes..." : "Save Changes"}
                    </button>
                </form>
            </main>
        </div>
    );
}

export const getServerSideProps = async (context: any) => {
    const id = context?.params?.id;
    await db.connectDb();
    try {
        const product = await Product.findById(id).lean();
        return {
            props: {
                product: product ? JSON.parse(JSON.stringify(product)) : null,
            },
        };
    } catch {
        return {
            props: {
                product: null,
            },
        };
    }
};
