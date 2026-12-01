import React, { useState } from "react";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addToCart, updateCart } from "@/redux/slices/CartSlice";
import { RootState } from "@/redux/store";
import GlassProductCard from "@/components/Home/GlassProductCard";
import { CheckCircleIcon, XCircleIcon, StarIcon } from "@heroicons/react/24/solid";

interface ProductPageProps {
    product: any;
    recommendedProducts: any[];
}

export default function ProductPage({
    product,
    recommendedProducts,
}: ProductPageProps) {
    const router = useRouter();
    const dispatch = useDispatch();
    const cartItems = useSelector((state: RootState) => state.cart.cartItems || []);

    const subProducts = product?.subProducts || [];
    const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
    const [selectedImageIdx, setSelectedImageIdx] = useState(0);
    const [cartNotice, setCartNotice] = useState("");

    // Review state
    const [reviews, setReviews] = useState<any[]>(product?.reviews || []);
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [reviewerName, setReviewerName] = useState("");
    const [reviewText, setReviewText] = useState("");
    const [reviewRating, setReviewRating] = useState(5);
    const [submittingReview, setSubmittingReview] = useState(false);

    const activeVariant = subProducts[selectedVariantIdx] || subProducts[0] || {};
    const images: string[] = (activeVariant.images || []).map(
        (img: any) => img?.url || img || "/images/glass/clear-9h.svg"
    );
    const displayImages =
        images.length > 0 ? images : ["/images/glass/clear-9h.svg"];
    const mainImage = displayImages[selectedImageIdx] || displayImages[0];

    const basePrice = Number(activeVariant?.sizes?.[0]?.price || 10);
    const discount = Number(activeVariant?.discount || 0);
    const offerPrice =
        discount > 0 ? +(basePrice - (basePrice * discount) / 100).toFixed(2) : basePrice;

    // Collect all user review images for the right column of Product review box
    const reviewImages: string[] = [];
    reviews.forEach((rev) => {
        (rev.images || []).forEach((img: any) => {
            const url = img?.url || img;
            if (url) reviewImages.push(url);
        });
    });

    const handleVariantChange = (idx: number) => {
        setSelectedVariantIdx(idx);
        setSelectedImageIdx(0);
        setCartNotice("");
    };

    const addSelectedToCart = () => {
        const glassType = activeVariant.glassType || "Clear 9H HD";
        const sizeLabel = activeVariant?.sizes?.[0]?.size || "Standard";
        const uid = `${product._id}_${selectedVariantIdx}_${sizeLabel}`;
        const existingIdx = cartItems.findIndex((item: any) => item._uid === uid);

        const itemPayload = {
            _id: product._id,
            _uid: uid,
            name: `${product.name} (${glassType})`,
            slug: product.slug,
            brand: product.brand,
            price: offerPrice,
            priceBefore: basePrice,
            discount,
            shipping: product.shipping || 0,
            qty: 1,
            size: `${glassType} - ${sizeLabel}`,
            style: selectedVariantIdx,
            images: displayImages.map((url) => ({ url })),
            color: activeVariant.color || { color: "#0284c7", image: mainImage },
        };

        if (existingIdx > -1) {
            const updated = cartItems.map((item: any, i: number) =>
                i === existingIdx ? { ...item, qty: (item.qty || 1) + 1 } : item
            );
            dispatch(updateCart(updated));
        } else {
            dispatch(addToCart(itemPayload));
        }
    };

    const handleAddToCart = () => {
        addSelectedToCart();
        setCartNotice(
            `Added "${product.phoneModel || product.name} — ${activeVariant.glassType || "Tempered Glass"}" to cart!`
        );
        setTimeout(() => setCartNotice(""), 3500);
    };

    const handleBuyNow = () => {
        addSelectedToCart();
        router.push("/cart");
    };

    const handleSubmitReview = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!reviewText.trim()) return;
        setSubmittingReview(true);
        try {
            const { data } = await axios.post(`/api/product/${product._id}/review`, {
                reviewerName: reviewerName.trim() || "Verified Buyer",
                rating: reviewRating,
                review: reviewText.trim(),
            });
            if (data?.reviews) {
                setReviews(data.reviews);
            }
            setReviewerName("");
            setReviewText("");
            setShowReviewForm(false);
        } catch (err) {
            console.error(err);
        } finally {
            setSubmittingReview(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
            {/* Top Showcase: Left 4 thumbnails + Right Main Product Image */}
            <section className="bg-white border border-sky-200 shadow-sm rounded-2xl p-4 sm:p-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                    {/* Left: Vertical stack of other images */}
                    <div className="md:col-span-2 flex md:flex-col gap-3 order-2 md:order-1 overflow-x-auto pb-1 md:pb-0">
                        {displayImages.slice(0, 4).map((imgUrl, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setSelectedImageIdx(idx)}
                                className={`shrink-0 w-20 h-20 md:w-full md:aspect-square rounded-xl border-2 bg-sky-50/50 p-1.5 transition ${
                                    selectedImageIdx === idx
                                        ? "border-sky-600 ring-2 ring-sky-200"
                                        : "border-sky-100 hover:border-sky-400"
                                }`}
                            >
                                <img
                                    src={imgUrl}
                                    alt={`${product.name} view ${idx + 1}`}
                                    className="w-full h-full object-contain"
                                />
                            </button>
                        ))}
                    </div>

                    {/* Right: Current Product Image */}
                    <div className="md:col-span-10 order-1 md:order-2">
                        <div className="w-full h-72 sm:h-96 md:h-[420px] rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50/80 via-white to-indigo-50/50 flex items-center justify-center p-6">
                            <img
                                src={mainImage}
                                alt={product.name}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                    </div>
                </div>

                {/* Product Title & Tempered Glass Type Selector for this Single Mobile Phone */}
                <div className="mt-6 pt-5 border-t border-slate-200 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                                {product.brand} &bull; {product.phoneModel || "Mobile Phone"}
                            </span>
                            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                                {product.name}
                            </h1>
                        </div>
                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full self-start">
                            {subProducts.length} Tempered Glass{" "}
                            {subProducts.length === 1 ? "Type" : "Types"} Available
                        </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                        {product.description}
                    </p>

                    {/* Select Glass Type for this Phone */}
                    {subProducts.length > 0 && (
                        <div className="space-y-2">
                            <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                                Select Tempered Glass Type:
                            </span>
                            <div className="flex flex-wrap gap-2.5">
                                {subProducts.map((sp: any, idx: number) => (
                                    <button
                                        key={sp.sku || idx}
                                        type="button"
                                        onClick={() => handleVariantChange(idx)}
                                        className={`rounded-full border-2 px-4 py-1.5 text-xs sm:text-sm font-bold transition ${
                                            selectedVariantIdx === idx
                                                ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                                                : "border-sky-200 bg-sky-50/50 text-sky-900 hover:border-sky-500"
                                        }`}
                                    >
                                        {sp.glassType || `Type ${idx + 1}`}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* 3-Box Info Row matching sketch: Corrected Price (Offer) | Shipping Details | Other Details */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Box 1: Offer Price + Crossed-out Original Price */}
                <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center space-y-1.5 shadow-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-emerald-700">
                            ${offerPrice.toFixed(2)}
                        </span>
                        <CheckCircleIcon className="w-6 h-6 text-emerald-600" />
                    </div>
                    {discount > 0 && (
                        <div className="flex items-center gap-2 text-slate-400">
                            <span className="text-base font-semibold line-through">
                                ${basePrice.toFixed(2)}
                            </span>
                            <XCircleIcon className="w-5 h-5 text-rose-500" />
                        </div>
                    )}
                </div>

                {/* Box 2: Shipping Details */}
                <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
                    <span className="text-xl font-bold text-sky-900">
                        {Number(product.shipping) === 0
                            ? "Free Delivery"
                            : `Shipping: $${product.shipping}`}
                    </span>
                    <span className="text-xs text-sky-700 mt-1">
                        Dispatched within 24 hours
                    </span>
                </div>

                {/* Box 3: Other Details */}
                <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
                    <span className="text-xl font-bold text-amber-900">
                        {product.exchangePolicy || product.refundPolicy || "No Exchange"}
                    </span>
                    <span className="text-xs text-amber-700 mt-1">
                        9H Scratch &amp; Drop Protection
                    </span>
                </div>
            </section>

            {/* Action Buttons Row: Buy Now | Add to cart */}
            <section className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                        type="button"
                        onClick={handleBuyNow}
                        className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3.5 text-base font-bold shadow-md hover:from-orange-600 hover:to-amber-600 transition"
                    >
                        Buy Now
                    </button>
                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className="w-full rounded-full border-2 border-sky-600 bg-white text-sky-700 py-3.5 text-base font-bold hover:bg-sky-50 transition"
                    >
                        Add to cart
                    </button>
                </div>

                {cartNotice && (
                    <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 text-sm font-semibold text-emerald-800 text-center">
                        {cartNotice}
                    </div>
                )}
            </section>

            {/* Product Review Box matching sketch: Text Reviews (Left) + User Review Images (Right) */}
            <section className="bg-white border-2 border-slate-900 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                        Product review
                    </h2>
                    <button
                        type="button"
                        onClick={() => setShowReviewForm((prev) => !prev)}
                        className="rounded-full border-2 border-slate-900 px-4 py-1.5 text-xs font-bold text-slate-900 hover:bg-slate-900 hover:text-white transition"
                    >
                        {showReviewForm ? "Cancel" : "Write a Review"}
                    </button>
                </div>

                {showReviewForm && (
                    <form
                        onSubmit={handleSubmitReview}
                        className="bg-slate-50 border border-slate-300 rounded-xl p-4 space-y-3"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                                type="text"
                                value={reviewerName}
                                onChange={(e) => setReviewerName(e.target.value)}
                                placeholder="Your Name"
                                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />
                            <select
                                value={reviewRating}
                                onChange={(e) => setReviewRating(Number(e.target.value))}
                                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                            >
                                <option value={5}>5 Stars — Excellent</option>
                                <option value={4}>4 Stars — Good</option>
                                <option value={3}>3 Stars — Average</option>
                                <option value={2}>2 Stars — Fair</option>
                                <option value={1}>1 Star — Poor</option>
                            </select>
                        </div>
                        <textarea
                            rows={3}
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            placeholder="Share how this tempered glass fits your phone..."
                            required
                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                        />
                        <button
                            type="submit"
                            disabled={submittingReview}
                            className="rounded-full bg-slate-900 text-white px-5 py-2 text-xs font-bold hover:bg-slate-800 disabled:opacity-50"
                        >
                            {submittingReview ? "Posting..." : "Post Review"}
                        </button>
                    </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {/* Left: Product review in text */}
                    <div className="md:col-span-7 space-y-4">
                        {reviews.length > 0 ? (
                            reviews.map((rev: any, idx: number) => (
                                <div
                                    key={rev._id || idx}
                                    className="border-b border-slate-200 pb-3 last:border-b-0 last:pb-0"
                                >
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <span className="text-sm font-bold text-slate-900">
                                            {rev.reviewerName ||
                                                rev.reviewBy?.name ||
                                                "Verified Buyer"}
                                        </span>
                                        <div className="flex items-center gap-0.5 text-amber-500">
                                            {Array.from({ length: rev.rating || 5 }).map(
                                                (_, sIdx) => (
                                                    <StarIcon key={sIdx} className="w-4 h-4" />
                                                )
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-sm text-slate-700 leading-relaxed">
                                        {rev.review}
                                    </p>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm text-slate-500">
                                No reviews yet. Be the first to review this tempered glass!
                            </p>
                        )}
                    </div>

                    {/* Right: Product review images (by user) numbered 1, 2, ... */}
                    <div className="md:col-span-5 space-y-3">
                        <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                            Customer Photos
                        </span>
                        {reviewImages.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3">
                                {reviewImages.slice(0, 4).map((url, idx) => (
                                    <div
                                        key={idx}
                                        className="relative h-28 rounded-xl border-2 border-slate-900 bg-slate-50 overflow-hidden p-2 flex items-center justify-center"
                                    >
                                        <span className="absolute top-1.5 left-2 text-xs font-extrabold text-slate-900 bg-white/90 px-1.5 py-0.5 rounded border border-slate-300">
                                            {idx + 1}
                                        </span>
                                        <img
                                            src={url}
                                            alt={`Customer review ${idx + 1}`}
                                            className="max-h-full max-w-full object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-xl border-2 border-dashed border-slate-300 p-6 text-center text-xs text-slate-400">
                                No customer images uploaded yet
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Recommend Section: 4-column grid matching sketch */}
            {recommendedProducts.length > 0 && (
                <section className="space-y-4">
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                        Recommend
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                        {recommendedProducts.slice(0, 4).map((rec) => (
                            <GlassProductCard key={rec._id} product={rec} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
