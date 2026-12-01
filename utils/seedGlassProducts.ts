import Product from "@/models/Product";
import Category from "@/models/Category";

const SAMPLE_PRODUCTS = [
    {
        name: "iPhone 16 Pro Max Tempered Glass",
        phoneModel: "iPhone 16 Pro Max",
        brand: "Apple",
        slug: "iphone-16-pro-max-tempered-glass",
        description:
            "Precision laser-cut 9H tempered mobile phone glass engineered specifically for iPhone 16 Pro Max. Ultra-thin 0.33mm profile with oleophobic nano-coating and bubble-free adhesive.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.8,
        numberReviews: 2,
        details: [
            { name: "Hardness", value: "9H Tempered" },
            { name: "Thickness", value: "0.33mm Ultra-Thin" },
            { name: "Compatibility", value: "Apple iPhone 16 Pro Max" },
            { name: "Kit Included", value: "Wet/Dry Wipes + Dust Sticker" },
        ],
        reviews: [
            {
                reviewerName: "Aarav M.",
                rating: 5,
                review: "Zero bubbles and super smooth edge! Fits my iPhone 16 Pro Max with a Spigen case without lifting.",
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
            },
            {
                reviewerName: "Priya S.",
                rating: 5,
                review: "The privacy glass variant works great on the metro. Screen stays crisp straight-on.",
                images: [{ url: "/images/glass/privacy-spy.svg" }],
            },
        ],
        subProducts: [
            {
                glassType: "Clear 9H HD",
                sku: "AP-16PM-CLR",
                discount: 40,
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
                color: { color: "#0284c7", image: "/images/glass/clear-9h.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 50, price: 10.0 }],
            },
            {
                glassType: "Privacy 28° Anti-Spy",
                sku: "AP-16PM-PRV",
                discount: 35,
                images: [
                    { url: "/images/glass/privacy-spy.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
                color: { color: "#111827", image: "/images/glass/privacy-spy.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 35, price: 14.0 }],
            },
            {
                glassType: "Matte Anti-Glare",
                sku: "AP-16PM-MAT",
                discount: 40,
                images: [
                    { url: "/images/glass/matte-gaming.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
                color: { color: "#334155", image: "/images/glass/matte-gaming.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 40, price: 12.0 }],
            },
        ],
    },
    {
        name: "Samsung Galaxy S24 Ultra Tempered Glass",
        phoneModel: "Galaxy S24 Ultra",
        brand: "Samsung",
        slug: "samsung-galaxy-s24-ultra-tempered-glass",
        description:
            "Ultrasonic fingerprint-compatible tempered glass for Samsung Galaxy S24 Ultra. Crystal clarity with anti-reflective coating and full S-Pen responsiveness.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.9,
        numberReviews: 2,
        details: [
            { name: "Hardness", value: "9H Aluminosilicate" },
            { name: "Fingerprint", value: "Ultrasonic Compatible" },
            { name: "Compatibility", value: "Samsung Galaxy S24 Ultra" },
        ],
        reviews: [
            {
                reviewerName: "Rohan K.",
                rating: 5,
                review: "Fingerprint sensor unlocks instantly! Best tempered glass for S24 Ultra.",
                images: [
                    { url: "/images/glass/uv-curved.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
            },
            {
                reviewerName: "Neha V.",
                rating: 5,
                review: "Clean installation in 2 minutes. No rainbow effect.",
                images: [],
            },
        ],
        subProducts: [
            {
                glassType: "UV Curved 3D",
                sku: "SM-S24U-UV",
                discount: 40,
                images: [
                    { url: "/images/glass/uv-curved.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
                color: { color: "#0891b2", image: "/images/glass/uv-curved.svg" },
                sizes: [{ size: "Full Glue", qty: 45, price: 12.0 }],
            },
            {
                glassType: "Clear 9H HD",
                sku: "SM-S24U-CLR",
                discount: 40,
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#0284c7", image: "/images/glass/clear-9h.svg" },
                sizes: [{ size: "Standard", qty: 60, price: 10.0 }],
            },
            {
                glassType: "Blue Light Eye Care",
                sku: "SM-S24U-BLU",
                discount: 30,
                images: [
                    { url: "/images/glass/blue-light.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                ],
                color: { color: "#4f46e5", image: "/images/glass/blue-light.svg" },
                sizes: [{ size: "Standard", qty: 30, price: 13.0 }],
            },
        ],
    },
    {
        name: "OnePlus 12 5G Tempered Glass",
        phoneModel: "OnePlus 12",
        brand: "OnePlus",
        slug: "oneplus-12-tempered-glass",
        description:
            "Curved-edge 9H tempered glass tailored for the OnePlus 12 5G ProXDR display. Smooth 2.5D rounded edges with high touch sensitivity for gaming.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.7,
        numberReviews: 1,
        details: [
            { name: "Hardness", value: "9H Tempered" },
            { name: "Edge", value: "3D Curved" },
            { name: "Compatibility", value: "OnePlus 12 5G" },
        ],
        reviews: [
            {
                reviewerName: "Vikram D.",
                rating: 5,
                review: "Matte gaming glass feels silky smooth for BGMI and COD Mobile. Zero fingerprints!",
                images: [{ url: "/images/glass/matte-gaming.svg" }],
            },
        ],
        subProducts: [
            {
                glassType: "Matte Anti-Glare",
                sku: "OP-12-MAT",
                discount: 40,
                images: [
                    { url: "/images/glass/matte-gaming.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#334155", image: "/images/glass/matte-gaming.svg" },
                sizes: [{ size: "3D Curved", qty: 40, price: 10.0 }],
            },
            {
                glassType: "UV Curved 3D",
                sku: "OP-12-UV",
                discount: 35,
                images: [
                    { url: "/images/glass/uv-curved.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#0891b2", image: "/images/glass/uv-curved.svg" },
                sizes: [{ size: "3D Curved", qty: 25, price: 11.5 }],
            },
        ],
    },
    {
        name: "Google Pixel 9 Pro Tempered Glass",
        phoneModel: "Pixel 9 Pro",
        brand: "Google",
        slug: "google-pixel-9-pro-tempered-glass",
        description:
            "High-transparency tempered screen protector for Google Pixel 9 Pro. Preserves true OLED colors and works seamlessly with face unlock and fingerprint.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.8,
        numberReviews: 1,
        details: [
            { name: "Hardness", value: "9H Sapphire Coated" },
            { name: "Clarity", value: "99.9% HD" },
            { name: "Compatibility", value: "Google Pixel 9 Pro" },
        ],
        reviews: [
            {
                reviewerName: "Ananya R.",
                rating: 5,
                review: "Aligns perfectly with the front camera cutout. Very clear.",
                images: [{ url: "/images/glass/clear-9h.svg" }],
            },
        ],
        subProducts: [
            {
                glassType: "Clear 9H HD",
                sku: "GP-9P-CLR",
                discount: 40,
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                ],
                color: { color: "#0284c7", image: "/images/glass/clear-9h.svg" },
                sizes: [{ size: "Case-Friendly", qty: 35, price: 10.0 }],
            },
            {
                glassType: "Privacy 28° Anti-Spy",
                sku: "GP-9P-PRV",
                discount: 35,
                images: [
                    { url: "/images/glass/privacy-spy.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#111827", image: "/images/glass/privacy-spy.svg" },
                sizes: [{ size: "Case-Friendly", qty: 20, price: 13.0 }],
            },
        ],
    },
    {
        name: "Xiaomi 14 Ultra Tempered Glass",
        phoneModel: "Xiaomi 14 Ultra",
        brand: "Xiaomi",
        slug: "xiaomi-14-ultra-tempered-glass",
        description:
            "Full-coverage 9H tempered glass for Xiaomi 14 Ultra. Scratch-resistant, shatterproof, and engineered for zero touch latency.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.6,
        numberReviews: 1,
        details: [
            { name: "Hardness", value: "9H" },
            { name: "Coating", value: "Oleophobic Anti-Smudge" },
            { name: "Compatibility", value: "Xiaomi 14 Ultra" },
        ],
        reviews: [
            {
                reviewerName: "Karan P.",
                rating: 5,
                review: "Saved my screen from a concrete drop! Immediately ordering another.",
                images: [{ url: "/images/glass/hardness-test.svg" }],
            },
        ],
        subProducts: [
            {
                glassType: "Clear 9H HD",
                sku: "XM-14U-CLR",
                discount: 40,
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
                color: { color: "#0284c7", image: "/images/glass/clear-9h.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 55, price: 9.5 }],
            },
            {
                glassType: "Blue Light Eye Care",
                sku: "XM-14U-BLU",
                discount: 40,
                images: [
                    { url: "/images/glass/blue-light.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                ],
                color: { color: "#4f46e5", image: "/images/glass/blue-light.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 30, price: 11.0 }],
            },
        ],
    },
    {
        name: "iPhone 15 Tempered Glass",
        phoneModel: "iPhone 15",
        brand: "Apple",
        slug: "iphone-15-tempered-glass",
        description:
            "Dynamic Island compatible 9H tempered glass for Apple iPhone 15. Available in Clear HD, Matte Gaming, and Privacy Anti-Spy variants.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.9,
        numberReviews: 2,
        details: [
            { name: "Hardness", value: "9H Tempered" },
            { name: "Thickness", value: "0.3mm" },
            { name: "Compatibility", value: "Apple iPhone 15" },
        ],
        reviews: [
            {
                reviewerName: "Sneha T.",
                rating: 5,
                review: "Super easy to apply with the included dust sticker.",
                images: [{ url: "/images/glass/install-kit.svg" }],
            },
            {
                reviewerName: "Dev B.",
                rating: 5,
                review: "Great value for money, crystal clear display.",
                images: [{ url: "/images/glass/clear-9h.svg" }],
            },
        ],
        subProducts: [
            {
                glassType: "Clear 9H HD",
                sku: "AP-15-CLR",
                discount: 40,
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
                color: { color: "#0284c7", image: "/images/glass/clear-9h.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 80, price: 9.0 }],
            },
            {
                glassType: "Matte Anti-Glare",
                sku: "AP-15-MAT",
                discount: 40,
                images: [
                    { url: "/images/glass/matte-gaming.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#334155", image: "/images/glass/matte-gaming.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 45, price: 10.5 }],
            },
            {
                glassType: "Privacy 28° Anti-Spy",
                sku: "AP-15-PRV",
                discount: 40,
                images: [
                    { url: "/images/glass/privacy-spy.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#111827", image: "/images/glass/privacy-spy.svg" },
                sizes: [{ size: "Edge-to-Edge", qty: 40, price: 12.0 }],
            },
        ],
    },
    {
        name: "Nothing Phone (2) Tempered Glass",
        phoneModel: "Nothing Phone (2)",
        brand: "Nothing",
        slug: "nothing-phone-2-tempered-glass",
        description:
            "Flat edge-to-edge 9H tempered glass built for Nothing Phone (2). Ultra-clean minimalist borderless design with anti-fingerprint coating.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.8,
        numberReviews: 1,
        details: [
            { name: "Hardness", value: "9H" },
            { name: "Design", value: "Borderless Clear" },
            { name: "Compatibility", value: "Nothing Phone (2)" },
        ],
        reviews: [
            {
                reviewerName: "Arjun N.",
                rating: 5,
                review: "Fits the symmetrical bezels of Nothing Phone 2 like a glove.",
                images: [{ url: "/images/glass/oleophobic.svg" }],
            },
        ],
        subProducts: [
            {
                glassType: "Clear 9H HD",
                sku: "NT-P2-CLR",
                discount: 40,
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/install-kit.svg" },
                ],
                color: { color: "#0284c7", image: "/images/glass/clear-9h.svg" },
                sizes: [{ size: "Borderless", qty: 40, price: 10.0 }],
            },
            {
                glassType: "Matte Anti-Glare",
                sku: "NT-P2-MAT",
                discount: 35,
                images: [
                    { url: "/images/glass/matte-gaming.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#334155", image: "/images/glass/matte-gaming.svg" },
                sizes: [{ size: "Borderless", qty: 25, price: 11.0 }],
            },
        ],
    },
    {
        name: "Samsung Galaxy A55 5G Tempered Glass",
        phoneModel: "Galaxy A55 5G",
        brand: "Samsung",
        slug: "samsung-galaxy-a55-5g-tempered-glass",
        description:
            "Everyday drop and scratch protection for Samsung Galaxy A55 5G. 9H tempered glass with smooth 2.5D edges and fast bubble-free installation.",
        shipping: 0,
        exchangePolicy: "No Exchange",
        refundPolicy: "No Exchange",
        rating: 4.7,
        numberReviews: 1,
        details: [
            { name: "Hardness", value: "9H" },
            { name: "Thickness", value: "0.33mm" },
            { name: "Compatibility", value: "Samsung Galaxy A55 5G" },
        ],
        reviews: [
            {
                reviewerName: "Meera J.",
                rating: 5,
                review: "Great price and fast free delivery.",
                images: [{ url: "/images/glass/clear-9h.svg" }],
            },
        ],
        subProducts: [
            {
                glassType: "Clear 9H HD",
                sku: "SM-A55-CLR",
                discount: 40,
                images: [
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                    { url: "/images/glass/oleophobic.svg" },
                ],
                color: { color: "#0284c7", image: "/images/glass/clear-9h.svg" },
                sizes: [{ size: "Standard", qty: 70, price: 8.5 }],
            },
            {
                glassType: "Privacy 28° Anti-Spy",
                sku: "SM-A55-PRV",
                discount: 40,
                images: [
                    { url: "/images/glass/privacy-spy.svg" },
                    { url: "/images/glass/clear-9h.svg" },
                    { url: "/images/glass/install-kit.svg" },
                    { url: "/images/glass/hardness-test.svg" },
                ],
                color: { color: "#111827", image: "/images/glass/privacy-spy.svg" },
                sizes: [{ size: "Standard", qty: 35, price: 11.0 }],
            },
        ],
    },
];

let hasCheckedSeed = false;

export async function ensureSeededGlassProducts() {
    if (hasCheckedSeed) return false;
    const count = await Product.countDocuments();
    if (count > 0) {
        hasCheckedSeed = true;
        return false;
    }

    let category = await Category.findOne({ slug: "tempered-mobile-phone-glass" });
    if (!category) {
        category = await Category.create({
            name: "Tempered Mobile Phone Glass",
            slug: "tempered-mobile-phone-glass",
        });
    }

    for (const item of SAMPLE_PRODUCTS) {
        await Product.create({
            ...item,
            category: category._id,
        });
    }
    hasCheckedSeed = true;
    return true;
}
