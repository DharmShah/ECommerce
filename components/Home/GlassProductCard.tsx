import React from "react";
import Link from "next/link";

export interface GlassProductCardProps {
    product: any;
}

export function getProductPricing(product: any, styleIndex = 0) {
    const sub = product?.subProducts?.[styleIndex] || product?.subProducts?.[0];
    const basePrice = Number(sub?.sizes?.[0]?.price || 10);
    const discount = Number(sub?.discount || 0);
    const offerPrice =
        discount > 0 ? +(basePrice - (basePrice * discount) / 100).toFixed(2) : basePrice;
    const image =
        sub?.images?.[0]?.url ||
        sub?.images?.[0] ||
        "/images/glass/clear-9h.svg";
    const glassTypes = (product?.subProducts || [])
        .map((sp: any) => sp.glassType || sp.sku)
        .filter(Boolean);

    return { basePrice, discount, offerPrice, image, glassTypes };
}

export default function GlassProductCard({ product }: GlassProductCardProps) {
    const { basePrice, discount, offerPrice, image, glassTypes } =
        getProductPricing(product, 0);

    return (
        <div className="bg-white border border-sky-100 rounded-2xl p-3.5 flex flex-col justify-between shadow-sm hover:shadow-lg hover:border-sky-300 transition duration-200">
            {/* Product Image */}
            <Link
                href={`/product/${product.slug}`}
                className="block w-full aspect-square rounded-xl border border-sky-100 bg-gradient-to-br from-sky-50/70 to-slate-50 overflow-hidden mb-3"
            >
                <img
                    src={image}
                    alt={product.name}
                    className="w-full h-full object-contain p-2 hover:scale-105 transition duration-300"
                />
            </Link>

            {/* Product Details */}
            <div className="space-y-1.5 mb-3">
                <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-full">
                        {product.brand || "Mobile"}
                    </span>
                    {discount > 0 && (
                        <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                            {discount}% OFF
                        </span>
                    )}
                </div>

                <Link href={`/product/${product.slug}`} className="block">
                    <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2 hover:text-sky-700 transition">
                        {product.name}
                    </h3>
                </Link>

                <p className="text-xs text-slate-500 line-clamp-1">
                    {glassTypes.length > 0
                        ? `${glassTypes.length} Glass ${glassTypes.length > 1 ? "Types" : "Type"}: ${glassTypes.join(", ")}`
                        : "9H Tempered Glass"}
                </p>

                <div className="flex items-baseline gap-2 pt-0.5">
                    <span className="text-base font-extrabold text-emerald-700">
                        ${offerPrice.toFixed(2)}
                    </span>
                    {discount > 0 && (
                        <span className="text-xs text-slate-400 line-through">
                            ${basePrice.toFixed(2)}
                        </span>
                    )}
                </div>
            </div>

            {/* Product Buy Now Button -> energetic coral/orange CTA */}
            <Link
                href={`/product/${product.slug}`}
                className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-2 text-center text-xs font-bold shadow-sm hover:from-orange-600 hover:to-amber-600 transition"
            >
                Buy Now
            </Link>
        </div>
    );
}
