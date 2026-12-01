import slugify from "slugify";
import db from "@/utils/db";
import Product from "@/models/Product";
import Category from "@/models/Category";

export default async function handler(req, res) {
    await db.connectDb();

    if (req.method === "POST") {
        try {
            const {
                brand,
                phoneModel,
                name,
                description,
                shipping = 0,
                exchangePolicy = "No Exchange",
                variants = [],
            } = req.body || {};

            if (!brand || !phoneModel || !variants.length) {
                return res.status(400).json({
                    message: "Phone company, phone model, and at least one tempered glass type are required.",
                });
            }

            let category = await Category.findOne({
                slug: "tempered-mobile-phone-glass",
            });
            if (!category) {
                category = await Category.create({
                    name: "Tempered Mobile Phone Glass",
                    slug: "tempered-mobile-phone-glass",
                });
            }

            const productName =
                name?.trim() || `${brand.trim()} ${phoneModel.trim()} Tempered Glass`;
            const baseSlug = slugify(productName, { lower: true, strict: true });
            const existing = await Product.findOne({ slug: baseSlug });
            const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

            const subProducts = variants.map((v, idx) => ({
                glassType: v.glassType || "Clear 9H HD",
                sku: v.sku || `${brand.slice(0, 2).toUpperCase()}-${Date.now().toString().slice(-4)}-${idx + 1}`,
                discount: Number(v.discount) || 0,
                images: (v.images && v.images.length ? v.images : ["/images/glass/clear-9h.svg"]).map(
                    (url) => (typeof url === "string" ? { url } : url)
                ),
                color: {
                    color: "#0284c7",
                    image: v.images?.[0] || "/images/glass/clear-9h.svg",
                },
                sizes: [
                    {
                        size: v.fitSize || "Edge-to-Edge",
                        qty: Number(v.qty) || 25,
                        price: Number(v.price) || 10,
                    },
                ],
            }));

            const created = await Product.create({
                name: productName,
                brand: brand.trim(),
                phoneModel: phoneModel.trim(),
                slug,
                description:
                    description?.trim() ||
                    `Precision 9H tempered mobile phone glass for ${brand.trim()} ${phoneModel.trim()}.`,
                category: category._id,
                shipping: Number(shipping) || 0,
                exchangePolicy: exchangePolicy.trim() || "No Exchange",
                refundPolicy: exchangePolicy.trim() || "No Exchange",
                subProducts,
            });

            return res.status(201).json({
                success: true,
                product: created,
                message: "Tempered glass product created successfully!",
            });
        } catch (error) {
            return res.status(500).json({ message: error.message || "Failed to create product" });
        }
    }

    if (req.method === "PUT") {
        try {
            const {
                id,
                brand,
                phoneModel,
                name,
                description,
                shipping = 0,
                exchangePolicy = "No Exchange",
                variants = [],
            } = req.body || {};

            if (!id || !brand || !phoneModel || !variants.length) {
                return res.status(400).json({
                    message: "Product ID, company, phone model, and at least one glass type are required.",
                });
            }

            const subProducts = variants.map((v, idx) => ({
                glassType: v.glassType || "Clear 9H HD",
                sku:
                    v.sku ||
                    `${brand.slice(0, 2).toUpperCase()}-${Date.now().toString().slice(-4)}-${idx + 1}`,
                discount: Number(v.discount) || 0,
                images: (
                    v.images && v.images.length ? v.images : ["/images/glass/clear-9h.svg"]
                ).map((url) => (typeof url === "string" ? { url } : url)),
                color: {
                    color: "#0284c7",
                    image: v.images?.[0]?.url || v.images?.[0] || "/images/glass/clear-9h.svg",
                },
                sizes: [
                    {
                        size: v.fitSize || "Edge-to-Edge",
                        qty: Number(v.qty) || 25,
                        price: Number(v.price) || 10,
                    },
                ],
            }));

            const updated = await Product.findByIdAndUpdate(
                id,
                {
                    name: name?.trim() || `${brand.trim()} ${phoneModel.trim()} Tempered Glass`,
                    brand: brand.trim(),
                    phoneModel: phoneModel.trim(),
                    description: description?.trim() || "",
                    shipping: Number(shipping) || 0,
                    exchangePolicy: exchangePolicy.trim() || "No Exchange",
                    refundPolicy: exchangePolicy.trim() || "No Exchange",
                    subProducts,
                },
                { new: true }
            );

            if (!updated) {
                return res.status(404).json({ message: "Product not found." });
            }

            return res.status(200).json({
                success: true,
                product: updated,
                message: "Tempered glass product updated successfully!",
            });
        } catch (error) {
            return res.status(500).json({ message: error.message || "Failed to update product" });
        }
    }

    if (req.method === "DELETE") {
        try {
            const { id } = req.query;
            if (!id) {
                return res.status(400).json({ message: "Product ID is required." });
            }
            await Product.findByIdAndDelete(id);
            return res.status(200).json({ success: true, message: "Product deleted." });
        } catch (error) {
            return res.status(500).json({ message: error.message || "Failed to delete product" });
        }
    }

    return res.status(405).json({ message: "Method not allowed" });
}
