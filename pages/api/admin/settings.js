import db from "@/utils/db";
import StoreSettings from "@/models/StoreSettings";

export default async function handler(req, res) {
    await db.connectDb();

    if (req.method === "GET") {
        let settings = await StoreSettings.findOne({ key: "default" }).lean();
        if (!settings) {
            settings = await StoreSettings.create({ key: "default" });
        }
        return res.status(200).json(settings);
    }

    if (req.method === "PUT") {
        try {
            const { marqueeEnabled, marqueeText, marqueeBadge } = req.body || {};
            const updated = await StoreSettings.findOneAndUpdate(
                { key: "default" },
                {
                    marqueeEnabled: Boolean(marqueeEnabled),
                    marqueeText: String(marqueeText || "40% Discount on Tempered Glass").trim(),
                    marqueeBadge: String(marqueeBadge || "SALEEEE").trim(),
                },
                { new: true, upsert: true }
            );
            return res.status(200).json({ success: true, settings: updated });
        } catch (error) {
            return res.status(500).json({ message: error.message || "Failed to save settings" });
        }
    }

    return res.status(405).json({ message: "Method not allowed" });
}
