import React from "react";
import useCart from "@/hooks/useCart";
import Image from "next/image";
import { useRouter } from "next/navigation";

export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
}

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();

    const router = useRouter();

    return (
        <div
            className="... cursor-pointer"
            onClick={() => router.push(`/products/${product.id}`)}
        >
            <div className="bg-white rounded-2xl shadow-md p-4 relative flex flex-col transition hover:scale-105 hover:shadow-lg justify-between h-[470px]">
                {/* Add to cart floating button */}
                <button
                    className="absolute top-3 left-3 bg-white rounded-full border border-gray-300 shadow w-8 h-8 flex items-center justify-center z-10 hover:bg-gray-100 transition"
                    onClick={(e) => {
                        e.stopPropagation();
                        addItem({ ...product, quantity: 1 })}
                    }
                    aria-label="Add to cart"
                >
                    <span className="text-2xl leading-4 text-gray-700">+</span>
                </button>
                {/* Product Image */}
                <div className="relative w-full h-48 mb-4 bg-gray-50 rounded-xl overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain p-4 rounded-xl"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        priority={false}
                    />
                </div>
                {/* Price tag */}
                <div className="absolute top-40 right-0 transform -translate-y-1/2">
            <span className="bg-violet-700 text-white font-bold px-4 py-1 rounded-md text-lg shadow-lg">
              USD {product.price}
            </span>
                </div>
                {/* Title */}
                <h3 className="mt-3 font-bold text-lg text-gray-900">{product.title}</h3>
                {/* Description */}
                <p className="mt-1 text-sm text-gray-600">{product.description}</p>
            </div>
        </div>
    );
}
