"use client";

import React, { ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import useCart from "../hooks/useCart";

interface HeaderProps {
    onSearch?: (search: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
    const { cart } = useCart();
    const router = useRouter();

    // Calculate total items in cart
    const itemCount = Object.values(cart.items).reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return (
        <header className="w-full bg-black py-4 px-2">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                {/* Left placeholder for logo, or empty for centered search bar */}
                <div className="w-32" />
                {/* Search bar - centered and large */}
                <div className="flex-1 flex justify-center">
                    <div className="relative w-full max-w-xl">
                        <input
                            type="text"
                            placeholder="Search products ..."
                            className="w-full pl-6 pr-10 py-2 rounded-full bg-white text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 transition"
                            onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                onSearch && onSearch(e.target.value)
                            }
                            style={{ fontWeight: 400, fontSize: "1rem" }}
                        />
                        {/* Search icon on right */}
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
                    </div>
                </div>
                {/* Cart icon with purple badge */}
                <div className="w-32 flex justify-end">
                    <button
                        onClick={() => router.push("/cart")}
                        className="relative"
                        aria-label="View cart"
                    >
                        <svg
                            className="w-10 h-10 text-white"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                        >
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61l1.38-7.39H6" />
                        </svg>
                        {itemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-violet-700 text-white text-sm font-bold rounded-full w-7 h-7 flex items-center justify-center shadow-lg border-2 border-white">
                {itemCount}
              </span>
                        )}
                    </button>
                </div>
            </div>
        </header>
    );
}
