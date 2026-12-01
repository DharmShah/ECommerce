import fs from "fs";
import path from "path";

export const config = {
    api: {
        bodyParser: {
            sizeLimit: "10mb",
        },
    },
};

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    try {
        const { dataUrl, fileName } = req.body || {};
        if (!dataUrl || typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) {
            return res.status(400).json({ message: "Invalid image data." });
        }

        const matches = dataUrl.match(/^data:image\/([a-zA-Z0-9+.-]+);base64,(.+)$/);
        if (!matches) {
            return res.status(400).json({ message: "Unsupported image format." });
        }

        const ext = matches[1] === "jpeg" ? "jpg" : matches[1].replace(/[^a-zA-Z0-9]/g, "");
        const base64Data = matches[2];
        const safeName = (fileName || "glass")
            .replace(/\.[^/.]+$/, "")
            .replace(/[^a-zA-Z0-9-_]/g, "-")
            .slice(0, 40);
        const finalName = `${safeName}-${Date.now()}.${ext || "png"}`;

        const uploadDir = path.join(process.cwd(), "public", "uploads");
        fs.mkdirSync(uploadDir, { recursive: true });
        fs.writeFileSync(path.join(uploadDir, finalName), Buffer.from(base64Data, "base64"));

        return res.status(200).json({
            success: true,
            url: `/uploads/${finalName}`,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Upload failed" });
    }
}
