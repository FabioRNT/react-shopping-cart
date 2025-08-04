import React, { useEffect, useState } from "react";
import ProductCard, { Product } from "./ProductCard";

const PAGE_SIZE = 3;

interface ProductListProps {
    search?: string;
}

export default function ProductList({ search }: ProductListProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .finally(() => setLoading(false));
    }, []);

    // Filter by search (case-insensitive, title or description)
    const filtered = search
        ? products.filter(
            (p) =>
                p.title.toLowerCase().includes(search.toLowerCase()) ||
                p.description.toLowerCase().includes(search.toLowerCase())
        )
        : products;

    const paginated = filtered.slice(0, visibleCount);

    return (
        <div className="w-full max-w-6xl mx-auto">
            {/* Grid of product cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
                {loading
                    ? Array(PAGE_SIZE)
                        .fill(0)
                        .map((_, i) => (
                            <div
                                key={i}
                                className="h-72 bg-gray-100 rounded-2xl animate-pulse"
                            />
                        ))
                    : paginated.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
            </div>
            {/* View More button */}
            {visibleCount < filtered.length && (
                <div className="flex justify-center my-8">
                    <button
                        onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}
                        className="flex items-center gap-2 bg-white text-black border border-gray-300 rounded-xl px-8 py-3 font-semibold shadow hover:bg-gray-100 transition text-lg"
                    >
                        {/* Eye icon */}
                        <svg
                            className="w-6 h-6 text-black"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                        >
                            <circle cx="12" cy="12" r="3.2" />
                            <path d="M2 12S5.5 5 12 5s10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                        </svg>
                        VIEW MORE
                    </button>
                </div>
            )}
        </div>
    );
}
