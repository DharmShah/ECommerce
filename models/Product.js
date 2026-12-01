import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema;

const reviewSchema = new mongoose.Schema({
    reviewBy: {
        type: ObjectId,
        ref: "User",
    },
    reviewerName: {
        type: String,
        default: "Verified Buyer",
    },
    rating: {
        type: Number,
        required: true,
        default: 5,
    },
    review: {
        type: String,
        required: true
    },
    size: {
        type: String,
    },
    style: {
        color: String,
        image: String,
    },
    fit: {
        type: String,
    },
    images: [],
    likes: [],
}, { timestamps: true });

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        brand: {
            type: String,
            required: true,
        },
        phoneModel: {
            type: String,
            default: "",
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        category: {
            type: ObjectId,
            ref: "Category",
        },
        subCategories: [
            {
                type: ObjectId,
                ref: "subCategory",
            },
        ],
        details: [
            {
                name: String,
                value: String,
            },
        ],
        questions: [
            {
                question: String,
                answer: String,
            },
        ],
        reviews: [reviewSchema],
        refundPolicy: {
            type: String,
            default: "No Exchange",
        },
        exchangePolicy: {
            type: String,
            default: "No Exchange",
        },
        rating: {
            type: Number,
            required: true,
            default: 0,
        },
        numberReviews: {
            type: Number,
            required: true,
            default: 0,
        },
        shipping: {
            type: Number,
            required: true,
            default: 0,
        },
        subProducts: [
            {
                glassType: {
                    type: String,
                    default: "Clear 9H HD",
                },
                sku: {
                    type: String,
                },
                images: [],
                description_images: [],
                color: {
                    color: {
                        type: String,
                    },
                    image: {
                        type: String,
                    },
                },
                sizes: [
                    {
                        size: String,
                        qty: Number,
                        price: Number,
                    },
                ],
                discount: {
                    type: Number,
                    default: 0,
                },
                sold: {
                    type: Number,
                    default: 0,
                },
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Product =
    mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
