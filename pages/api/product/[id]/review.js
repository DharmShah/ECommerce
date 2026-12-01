import db from "@/utils/db";
import Product from "@/models/Product";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        await db.connectDb();
        const { id } = req.query;
        const { reviewerName, rating, review } = req.body || {};

        if (!review || !String(review).trim()) {
            return res.status(400).json({ message: "Review text is required." });
        }

        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found." });
        }

        product.reviews.unshift({
            reviewerName: String(reviewerName || "Verified Buyer").trim(),
            rating: Number(rating) || 5,
            review: String(review).trim(),
            images: [],
        });

        product.numberReviews = product.reviews.length;
        const total = product.reviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
        product.rating = +(total / product.reviews.length).toFixed(1);

        await product.save();
        return res.status(200).json({
            success: true,
            reviews: product.reviews,
            rating: product.rating,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Failed to add review" });
    }
}
