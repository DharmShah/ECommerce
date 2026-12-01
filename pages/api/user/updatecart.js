import nc from "next-connect";
import db from "../../../utils/db";
import Product from "../../../models/Product";
import auth from "../../../middleware/auth";

const handler = nc().use(auth);

handler.post(async (req, res) => {
    try {
        await db.connectDb();
        const promises = (req.body.products || []).map(async (p) => {
            const productDb = await Product.findById(p._id).lean();
            if (!productDb) return p;

            const subProduct =
                productDb.subProducts?.[p.style || 0] || productDb.subProducts?.[0];
            if (!subProduct) return p;

            const matchedSize =
                subProduct.sizes?.find((x) => x.size === p.size) ||
                subProduct.sizes?.[0];
            const originalPrice = Number(matchedSize?.price ?? p.priceBefore ?? p.price ?? 10);
            const quantity = Number(matchedSize?.qty ?? 25);
            const discount = Number(subProduct.discount ?? 0);
            const offerPrice =
                discount > 0
                    ? Number((originalPrice - (originalPrice * discount) / 100).toFixed(2))
                    : originalPrice;

            return {
                ...p,
                priceBefore: originalPrice,
                price: offerPrice,
                discount,
                quantity,
                shippingFee: productDb.shipping || 0,
            };
        });
        const data = await Promise.all(promises);

        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ message: error.message, status: false });
    }
});

export default handler;
