import React, { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer";
import GlassProductCard from "@/components/Home/GlassProductCard";
import Product from "@/models/Product";
import StoreSettings from "@/models/StoreSettings";
import db from "@/utils/db";
import { ensureSeededGlassProducts } from "@/utils/seedGlassProducts";
import { FunnelIcon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Home({
    products,
    bannerSettings,
}: {
    products: any[];
    bannerSettings?: {
        marqueeEnabled: boolean;
        marqueeText: string;
        marqueeBadge: string;
    };
}) {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedBrand, setSelectedBrand] = useState("All");
    const [selectedGlassType, setSelectedGlassType] = useState("All");
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        if (typeof router.query.q === "string") {
            setSearchQuery(router.query.q);
        }
        if (typeof router.query.brand === "string") {
            setSelectedBrand(router.query.brand);
            setShowFilters(true);
        }
    }, [router.query.q, router.query.brand]);

    const brands = useMemo(() => {
        const set = new Set<string>();
        products.forEach((p) => {
            if (p.brand) set.add(p.brand);
        });
        return ["All", ...Array.from(set)];
    }, [products]);

    const glassTypes = useMemo(() => {
        const set = new Set<string>();
        products.forEach((p) => {
            (p.subProducts || []).forEach((sp: any) => {
                if (sp.glassType) set.add(sp.glassType);
            });
        });
        return ["All", ...Array.from(set)];
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            const matchesBrand =
                selectedBrand === "All" ||
                p.brand?.toLowerCase() === selectedBrand.toLowerCase();

            const matchesGlassType =
                selectedGlassType === "All" ||
                (p.subProducts || []).some(
                    (sp: any) =>
                        sp.glassType?.toLowerCase() === selectedGlassType.toLowerCase()
                );

            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
                !q ||
                p.name?.toLowerCase().includes(q) ||
                p.brand?.toLowerCase().includes(q) ||
                p.phoneModel?.toLowerCase().includes(q) ||
                (p.subProducts || []).some((sp: any) =>
                    sp.glassType?.toLowerCase().includes(q)
                );

            return matchesBrand && matchesGlassType && matchesSearch;
        });
    }, [products, selectedBrand, selectedGlassType, searchQuery]);

    const activeFilterCount =
        (selectedBrand !== "All" ? 1 : 0) + (selectedGlassType !== "All" ? 1 : 0);

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50/70 via-slate-50 to-white">
            <Header
                title="GlassShield — Tempered Mobile Phone Glass"
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />

            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 space-y-6">
                {/* Top Right Filters Row matching sketch */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <p className="text-xs sm:text-sm font-medium text-slate-600">
                            Showing <span className="font-bold text-sky-800">{filteredProducts.length}</span> mobile phone tempered glass models
                        </p>
                        <button
                            type="button"
                            onClick={() => setShowFilters((prev) => !prev)}
                            className="inline-flex items-center gap-2 rounded-xl border-2 border-sky-300 bg-white px-4 py-1.5 text-xs sm:text-sm font-semibold text-sky-900 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-sm transition"
                        >
                            <FunnelIcon className="w-4 h-4" />
                            Filters
                            {activeFilterCount > 0 && (
                                <span className="ml-0.5 rounded-full bg-orange-500 text-white text-[10px] px-1.5 py-0.5">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {showFilters && (
                        <div className="bg-white border-2 border-sky-200 rounded-2xl p-4 space-y-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Filter by Phone Company &amp; Glass Type
                                </span>
                                {activeFilterCount > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedBrand("All");
                                            setSelectedGlassType("All");
                                        }}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                                    >
                                        <XMarkIcon className="w-3.5 h-3.5" />
                                        Clear filters
                                    </button>
                                )}
                            </div>

                            <div className="space-y-2">
                                <div className="text-xs font-semibold text-slate-800">
                                    Mobile Company:
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {brands.map((brand) => (
                                        <button
                                            key={brand}
                                            type="button"
                                            onClick={() => setSelectedBrand(brand)}
                                            className={`rounded-full px-3.5 py-1 text-xs font-semibold border transition ${
                                                selectedBrand === brand
                                                    ? "bg-slate-900 text-white border-slate-900"
                                                    : "bg-slate-50 text-slate-700 border-slate-300 hover:border-slate-900"
                                            }`}
                                        >
                                            {brand}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="text-xs font-semibold text-slate-800">
                                    Tempered Glass Type:
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {glassTypes.map((gType) => (
                                        <button
                                            key={gType}
                                            type="button"
                                            onClick={() => setSelectedGlassType(gType)}
                                            className={`rounded-full px-3.5 py-1 text-xs font-semibold border transition ${
                                                selectedGlassType === gType
                                                    ? "bg-sky-700 text-white border-sky-700"
                                                    : "bg-slate-50 text-slate-700 border-slate-300 hover:border-slate-900"
                                            }`}
                                        >
                                            {gType}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Ads / Discounts Marquee Banner (controllable from Admin Dashboard) */}
                {(bannerSettings?.marqueeEnabled ?? true) && (
                    <div className="w-full rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 text-white px-4 py-2.5 shadow-md overflow-hidden border border-orange-300">
                        {/* @ts-ignore */}
                        <marquee behavior="scroll" direction="left" scrollamount="6">
                            <span className="inline-flex items-center gap-12 text-xs sm:text-sm font-semibold tracking-wide">
                                <span>{bannerSettings?.marqueeText || "40% Discount on Tempered Glass"}</span>
                                <span className="text-sm sm:text-base font-black tracking-widest uppercase bg-white text-rose-600 px-3 py-0.5 rounded-full shadow-sm">
                                    {bannerSettings?.marqueeBadge || "SALEEEE"}
                                </span>
                                <span>{bannerSettings?.marqueeText || "40% Discount on Tempered Glass"}</span>
                                <span className="text-sm sm:text-base font-black tracking-widest uppercase bg-white text-rose-600 px-3 py-0.5 rounded-full shadow-sm">
                                    {bannerSettings?.marqueeBadge || "SALEEEE"}
                                </span>
                                <span>{bannerSettings?.marqueeText || "40% Discount on Tempered Glass"}</span>
                            </span>
                        {/* @ts-ignore */}
                        </marquee>
                    </div>
                )}

                {/* 4-Column Product Grid matching sketch */}
                {filteredProducts.length > 0 ? (
                    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {filteredProducts.map((product) => (
                            <GlassProductCard key={product._id} product={product} />
                        ))}
                    </section>
                ) : (
                    <div className="bg-white border-2 border-slate-900 rounded-2xl p-12 text-center space-y-3">
                        <p className="text-base font-bold text-slate-900">
                            No tempered glass found for your search.
                        </p>
                        <p className="text-xs text-slate-500">
                            Try clearing your search or selecting another mobile company.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedBrand("All");
                                setSelectedGlassType("All");
                            }}
                            className="rounded-full border-2 border-slate-900 px-5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-900 hover:text-white transition"
                        >
                            Reset All Filters
                        </button>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}

export const getServerSideProps = async () => {
    await db.connectDb();
    try {
        await ensureSeededGlassProducts();
        const [products, settings] = await Promise.all([
            Product.find().sort({ updatedAt: -1 }).lean(),
            StoreSettings.findOne({ key: "default" }).lean(),
        ]);
        return {
            props: {
                products: JSON.parse(JSON.stringify(products)),
                bannerSettings: settings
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
