"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import useCart from "../../../hooks/useCart";
import Image from "next/image";

// Reuse your Product interface from ProductCard for type safety
interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    category: string;
}

export default function ProductDetailsPage() {
    const params = useParams();
    const id = typeof params?.id === "string" ? params.id : Array.isArray(params?.id) ? params.id[0] : undefined;
    const router = useRouter();
    const { addItem } = useCart();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        setLoading(true);
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((res) => res.json())
            .then((data) => setProduct(data))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[400px]">
                <div className="text-gray-500 text-lg">Loading product...</div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-500">
                <span>Product not found.</span>
                <button
                    onClick={() => router.push("/")}
                    className="mt-4 bg-violet-700 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-violet-800 transition"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto mt-10 bg-white rounded-2xl shadow-lg p-8 flex flex-col md:flex-row gap-8">
            {/* Product image */}
            <div className="flex-shrink-0 w-full md:w-1/2 flex items-center justify-center bg-gray-50 rounded-xl p-4">
                <Image
                    src={product.image}
                    alt={product.title}
                    width={340}
                    height={340}
                    className="object-contain h-72 w-auto"
                    priority
                />
            </div>
            {/* Product info */}
            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{product.title}</h2>
                <div className="text-xl font-bold text-violet-700 mb-3">
                    USD {product.price}
                </div>
                <p className="text-gray-700 mb-8">{product.description}</p>
                <button
                    className="bg-violet-700 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow hover:bg-violet-800 transition w-full sm:w-auto"
                    onClick={() => addItem({ ...product, quantity: 1 })}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
