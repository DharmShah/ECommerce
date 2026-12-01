import React from "react";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer";
import ProductPage from "@/components/ProductPage/ProductPage";
import db from "@/utils/db";
import Product from "@/models/Product";
import { ensureSeededGlassProducts } from "@/utils/seedGlassProducts";

const SingleProduct = ({ product, recommendedProducts }: any) => {
    if (!product) {
        return (
            <div className="min-h-screen flex flex-col bg-slate-50">
                <Header title="Product Not Found | GlassShield" />
                <main className="flex-1 flex items-center justify-center p-8">
                    <div className="bg-white border-2 border-slate-900 rounded-2xl p-8 text-center">
                        <h1 className="text-xl font-bold text-slate-900">
                            Tempered Glass Product Not Found
                        </h1>
                        <p className="text-sm text-slate-500 mt-2">
                            Please return to the home page to browse available mobile models.
                        </p>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Header title={`${product.name} | GlassShield`} />
            <main className="flex-1">
                <ProductPage
                    product={product}
                    recommendedProducts={recommendedProducts || []}
                />
            </main>
            <Footer />
        </div>
    );
};

export default SingleProduct;

export const getServerSideProps = async (context: any) => {
    const slug = context?.query?.slug;
    await db.connectDb();
    try {
        await ensureSeededGlassProducts();
        const product = await Product.findOne({ slug }).lean();

        if (!product) {
            return {
                props: {
                    product: null,
                    recommendedProducts: [],
                },
            };
        }

        const recommendedProducts = await Product.find({
            _id: { $ne: product._id },
        })
            .limit(4)
            .lean();

        return {
            props: {
                product: JSON.parse(JSON.stringify(product)),
                recommendedProducts: JSON.parse(JSON.stringify(recommendedProducts)),
            },
        };
    } finally {
        await db.disconnectDb();
    }
};
