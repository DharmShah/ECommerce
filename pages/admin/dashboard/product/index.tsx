import React, { useMemo, useState } from "react";
import Link from "next/link";
import axios from "axios";
import AdminHeader from "@/components/admin/AdminHeader";
import db from "@/utils/db";
import Product from "@/models/Product";
import { ensureSeededGlassProducts } from "@/utils/seedGlassProducts";
import {
    PlusIcon,
    TrashIcon,
    EyeIcon,
    PencilSquareIcon,
    MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

export default function AdminProductsList({
    initialProducts,
}: {
    initialProducts: any[];
}) {
    const [products, setProducts] = useState(initialProducts);
    const [search, setSearch] = useState("");
    const [brandFilter, setBrandFilter] = useState("All");

    const brands = useMemo(() => {
        const set = new Set<string>();
        products.forEach((p) => {
            if (p.brand) set.add(p.brand);
        });
        return ["All", ...Array.from(set)];
    }, [products]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return products.filter((p) => {
            const matchBrand =
                brandFilter === "All" ||
                p.brand?.toLowerCase() === brandFilter.toLowerCase();
            const matchSearch =
                !q ||
                p.name?.toLowerCase().includes(q) ||
                p.brand?.toLowerCase().includes(q) ||
                p.phoneModel?.toLowerCase().includes(q) ||
                (p.subProducts || []).some((sp: any) =>
                    sp.glassType?.toLowerCase().includes(q)
                );
            return matchBrand && matchSearch;
        });
    }, [products, search, brandFilter]);

    const stats = useMemo(() => {
        let variantsCount = 0;
        let totalStock = 0;
        let discountSum = 0;
        products.forEach((p) => {
            (p.subProducts || []).forEach((sp: any) => {
                variantsCount += 1;
                discountSum += Number(sp.discount || 0);
                (sp.sizes || []).forEach((s: any) => {
                    totalStock += Number(s.qty || 0);
                });
            });
        });
        const avgDiscount =
            variantsCount > 0 ? Math.round(discountSum / variantsCount) : 0;
        return {
            modelsCount: products.length,
            variantsCount,
            totalStock,
            avgDiscount,
        };
    }, [products]);

    const handleDelete = async (id: string) => {
        try {
            await axios.delete(`/api/admin/glass-product?id=${id}`);
            setProducts((prev) => prev.filter((p) => p._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <AdminHeader title="Admin: Tempered Glass Catalog | GlassShield" />
            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-extrabold text-slate-900">
                            Tempered Glass Catalog (Admin)
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1">
                            Manage mobile phone models, glass types, prices, discounts, and stock.
                        </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Link
                            href="/admin/dashboard"
                            className="rounded-full border-2 border-sky-200 bg-white px-4 py-2 text-xs font-bold text-sky-800 hover:bg-sky-50 transition"
                        >
                            Dashboard
                        </Link>
                        <Link
                            href="/admin/dashboard/product/create"
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-600 to-blue-700 text-white px-5 py-2.5 text-xs sm:text-sm font-bold shadow-sm hover:from-sky-700 hover:to-blue-800 transition"
                        >
                            <PlusIcon className="w-4 h-4" />
                            Add Phone &amp; Glass Types
                        </Link>
                    </div>
                </div>

                {/* Color-Therapy Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-sky-200 rounded-2xl p-4 shadow-sm">
                        <span className="text-xs font-bold uppercase text-sky-700">
                            Phone Models
                        </span>
                        <p className="text-2xl font-black text-slate-900 mt-1">
                            {stats.modelsCount}
                        </p>
                    </div>
                    <div className="bg-white border border-indigo-200 rounded-2xl p-4 shadow-sm">
                        <span className="text-xs font-bold uppercase text-indigo-700">
                            Glass Variants
                        </span>
                        <p className="text-2xl font-black text-slate-900 mt-1">
                            {stats.variantsCount}
                        </p>
                    </div>
                    <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-sm">
                        <span className="text-xs font-bold uppercase text-emerald-700">
                            Total Stock Units
                        </span>
                        <p className="text-2xl font-black text-slate-900 mt-1">
                            {stats.totalStock}
                        </p>
                    </div>
                    <div className="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm">
                        <span className="text-xs font-bold uppercase text-amber-700">
                            Avg. Discount
                        </span>
                        <p className="text-2xl font-black text-slate-900 mt-1">
                            {stats.avgDiscount}%
                        </p>
                    </div>
                </div>

                {/* Search + Company Filter Bar */}
                <div className="bg-white border border-sky-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between shadow-sm">
                    <div className="relative flex-1 max-w-sm">
                        <MagnifyingGlassIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search model or glass type..."
                            className="w-full rounded-full border border-sky-200 bg-sky-50/40 pl-9 pr-4 py-1.5 text-sm focus:bg-white focus:border-sky-600 focus:outline-none"
                        />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {brands.map((b) => (
                            <button
                                key={b}
                                type="button"
                                onClick={() => setBrandFilter(b)}
                                className={`rounded-full px-3 py-1 text-xs font-semibold border transition ${
                                    brandFilter === b
                                        ? "bg-sky-600 text-white border-sky-600"
                                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-400"
                                }`}
                            >
                                {b}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Catalog Table */}
                <div className="bg-white border border-sky-200 rounded-2xl overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-sky-200 bg-sky-50/80 text-xs font-extrabold uppercase text-sky-900">
                                    <th className="py-3.5 px-4">Company</th>
                                    <th className="py-3.5 px-4">Phone Model</th>
                                    <th className="py-3.5 px-4">Glass Types &amp; Pricing</th>
                                    <th className="py-3.5 px-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                                {filtered.map((p) => (
                                    <tr key={p._id} className="hover:bg-sky-50/30 transition">
                                        <td className="py-3.5 px-4 font-bold text-sky-700">
                                            {p.brand}
                                        </td>
                                        <td className="py-3.5 px-4 font-semibold text-slate-900">
                                            {p.phoneModel || p.name}
                                        </td>
                                        <td className="py-3.5 px-4">
                                            <div className="flex flex-wrap gap-1.5">
                                                {(p.subProducts || []).map(
                                                    (sp: any, idx: number) => {
                                                        const price = Number(
                                                            sp?.sizes?.[0]?.price || 10
                                                        );
                                                        const disc = Number(sp?.discount || 0);
                                                        const offer =
                                                            disc > 0
                                                                ? (
                                                                      price -
                                                                      (price * disc) / 100
                                                                  ).toFixed(2)
                                                                : price.toFixed(2);
                                                        return (
                                                            <span
                                                                key={idx}
                                                                className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-0.5 text-xs font-medium text-sky-900"
                                                            >
                                                                {sp.glassType || "Standard"} &bull;{" "}
                                                                <strong className="text-emerald-700">
                                                                    ${offer}
                                                                </strong>
                                                            </span>
                                                        );
                                                    }
                                                )}
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                                            <Link
                                                href={`/admin/dashboard/product/edit/${p._id}`}
                                                className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800 hover:bg-indigo-600 hover:text-white transition"
                                            >
                                                <PencilSquareIcon className="w-3.5 h-3.5" />
                                                Edit
                                            </Link>
                                            <Link
                                                href={`/product/${p.slug}`}
                                                className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800 hover:bg-sky-600 hover:text-white transition"
                                            >
                                                <EyeIcon className="w-3.5 h-3.5" />
                                                View
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(p._id)}
                                                className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 hover:bg-rose-600 hover:text-white transition"
                                            >
                                                <TrashIcon className="w-3.5 h-3.5" />
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-8 text-center text-sm text-slate-500"
                                        >
                                            No matching tempered glass products found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}

export const getServerSideProps = async () => {
    await db.connectDb();
    try {
        await ensureSeededGlassProducts();
        const products = await Product.find().sort({ updatedAt: -1 }).lean();
        return {
            props: {
                initialProducts: JSON.parse(JSON.stringify(products)),
            },
        };
    } finally {
        await db.disconnectDb();
    }
};
