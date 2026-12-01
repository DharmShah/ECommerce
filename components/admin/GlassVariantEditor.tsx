import React, { useState } from "react";
import axios from "axios";
import {
    PlusIcon,
    TrashIcon,
    PhotoIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";

export interface GlassVariantItem {
    glassType: string;
    sku?: string;
    price: string;
    discount: string;
    qty: string;
    fitSize?: string;
    images: string[];
}

export const GLASS_TYPE_SUGGESTIONS = [
    "Clear 9H HD",
    "Matte Anti-Glare",
    "Privacy 28° Anti-Spy",
    "UV Curved 3D",
    "Blue Light Eye Care",
    "Gorilla Ceramic 11D",
    "Edge-to-Edge 2.5D",
    "Camera Lens + Screen Combo",
    "Anti-Fingerprint Gaming",
    "Sapphire Coated 9H",
];

interface GlassVariantEditorProps {
    variants: GlassVariantItem[];
    setVariants: React.Dispatch<React.SetStateAction<GlassVariantItem[]>>;
}

export default function GlassVariantEditor({
    variants,
    setVariants,
}: GlassVariantEditorProps) {
    const [urlInputs, setUrlInputs] = useState<Record<number, string>>({});
    const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);

    const addVariant = () => {
        const nextSuggestion =
            GLASS_TYPE_SUGGESTIONS[variants.length % GLASS_TYPE_SUGGESTIONS.length];
        setVariants([
            ...variants,
            {
                glassType: nextSuggestion,
                price: "12.00",
                discount: "40",
                qty: "30",
                fitSize: "Edge-to-Edge",
                images: ["/images/glass/clear-9h.svg"],
            },
        ]);
    };

    const removeVariant = (idx: number) => {
        if (variants.length <= 1) return;
        setVariants(variants.filter((_, i) => i !== idx));
    };

    const updateField = (idx: number, field: keyof GlassVariantItem, value: any) => {
        setVariants(
            variants.map((v, i) => (i === idx ? { ...v, [field]: value } : v))
        );
    };

    const handleFileUpload = async (
        idx: number,
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        setUploadingIdx(idx);

        try {
            const uploadedUrls: string[] = [];
            for (const file of files) {
                const dataUrl = await new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(String(reader.result));
                    reader.onerror = reject;
                    reader.readAsDataURL(file);
                });
                const { data } = await axios.post("/api/admin/upload-image", {
                    dataUrl,
                    fileName: file.name,
                });
                if (data?.url) uploadedUrls.push(data.url);
            }

            if (uploadedUrls.length > 0) {
                setVariants((prev) =>
                    prev.map((v, i) =>
                        i === idx
                            ? { ...v, images: [...v.images, ...uploadedUrls] }
                            : v
                    )
                );
            }
        } catch (err) {
            console.error("Image upload failed:", err);
        } finally {
            setUploadingIdx(null);
            e.target.value = "";
        }
    };

    const handleAddImageUrl = (idx: number) => {
        const url = (urlInputs[idx] || "").trim();
        if (!url) return;
        setVariants((prev) =>
            prev.map((v, i) =>
                i === idx ? { ...v, images: [...v.images, url] } : v
            )
        );
        setUrlInputs((prev) => ({ ...prev, [idx]: "" }));
    };

    const removeImage = (variantIdx: number, imgIdx: number) => {
        setVariants((prev) =>
            prev.map((v, i) => {
                if (i !== variantIdx) return v;
                const nextImages = v.images.filter((_, j) => j !== imgIdx);
                return {
                    ...v,
                    images: nextImages.length > 0 ? nextImages : ["/images/glass/clear-9h.svg"],
                };
            })
        );
    };

    return (
        <div className="pt-4 border-t border-sky-100 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                        Tempered Glass Types for this Phone ({variants.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                        Add as many glass types as this phone supports (e.g. 5 for iPhone 11, 10 for Galaxy S25) — type any custom name and upload unique images per glass type.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={addVariant}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-sky-600 text-white px-4 py-2 text-xs font-bold shadow-sm hover:from-indigo-700 hover:to-sky-700 transition"
                >
                    <PlusIcon className="w-4 h-4" />
                    Add Glass Type
                </button>
            </div>

            <datalist id="glass-type-suggestions">
                {GLASS_TYPE_SUGGESTIONS.map((s) => (
                    <option key={s} value={s} />
                ))}
            </datalist>

            <div className="space-y-4">
                {variants.map((variant, idx) => (
                    <div
                        key={idx}
                        className="border-2 border-sky-100 rounded-2xl p-4 bg-gradient-to-br from-sky-50/50 via-white to-indigo-50/30 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-sky-900 bg-sky-100 px-3 py-1 rounded-full">
                                Glass Type #{idx + 1}
                            </span>
                            {variants.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeVariant(idx)}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
                                >
                                    <TrashIcon className="w-4 h-4" />
                                    Remove
                                </button>
                            )}
                        </div>

                        {/* Type Name, Price, Discount, Stock */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                    Glass Type Name (Type any or pick)
                                </label>
                                <input
                                    type="text"
                                    list="glass-type-suggestions"
                                    value={variant.glassType}
                                    onChange={(e) =>
                                        updateField(idx, "glassType", e.target.value)
                                    }
                                    placeholder="e.g. Gorilla Ceramic 11D"
                                    required
                                    className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                    Original Price ($)
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    step="0.01"
                                    value={variant.price}
                                    onChange={(e) => updateField(idx, "price", e.target.value)}
                                    className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs focus:border-sky-600 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                    Discount (%)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="95"
                                    value={variant.discount}
                                    onChange={(e) =>
                                        updateField(idx, "discount", e.target.value)
                                    }
                                    className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs focus:border-sky-600 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                                    Stock Qty
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    value={variant.qty}
                                    onChange={(e) => updateField(idx, "qty", e.target.value)}
                                    className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2 text-xs focus:border-sky-600 focus:outline-none"
                                />
                            </div>
                        </div>

                        {/* Product Images Upload & Preview for this Glass Type */}
                        <div className="pt-2 border-t border-sky-100 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                                    Images for &ldquo;{variant.glassType || `Type #${idx + 1}`}&rdquo;
                                </span>

                                <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-emerald-600 text-white px-3.5 py-1.5 text-xs font-bold hover:bg-emerald-700 transition shadow-sm">
                                    <PhotoIcon className="w-4 h-4" />
                                    {uploadingIdx === idx
                                        ? "Uploading..."
                                        : "Upload Images from PC"}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={(e) => handleFileUpload(idx, e)}
                                        className="hidden"
                                    />
                                </label>
                            </div>

                            {/* Paste Image URL option */}
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={urlInputs[idx] || ""}
                                    onChange={(e) =>
                                        setUrlInputs((prev) => ({
                                            ...prev,
                                            [idx]: e.target.value,
                                        }))
                                    }
                                    placeholder="Or paste an image URL (https://... or /images/glass/...)"
                                    className="flex-1 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs focus:border-sky-600 focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleAddImageUrl(idx)}
                                    className="rounded-xl bg-sky-100 text-sky-900 px-3 py-1.5 text-xs font-bold hover:bg-sky-200 transition"
                                >
                                    + Add URL
                                </button>
                            </div>

                            {/* Thumbnails Preview */}
                            <div className="flex flex-wrap gap-2.5 pt-1">
                                {variant.images.map((imgUrl, imgIdx) => (
                                    <div
                                        key={imgIdx}
                                        className="relative w-16 h-16 rounded-xl border border-sky-200 bg-white p-1 flex items-center justify-center group"
                                    >
                                        <img
                                            src={imgUrl}
                                            alt={`Variant ${idx + 1} img ${imgIdx + 1}`}
                                            className="w-full h-full object-contain rounded-lg"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => removeImage(idx, imgIdx)}
                                            title="Remove image"
                                            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center opacity-90 hover:opacity-100 shadow"
                                        >
                                            <XMarkIcon className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
