"use client";

import React from "react";
import useCart from "../../hooks/useCart";
import { useRouter } from "next/navigation";

export default function CartPage() {
    const { cart, removeItem, updateQuantity, clearCart } = useCart();
    const router = useRouter();

    const cartItems = Object.values(cart.items);

    // Calculate total
    const total = cart.total;

    return (
        <div className="max-w-3xl mx-auto mt-10 p-4">
            <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
            <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col min-h-[300px]">
                {cartItems.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-500 py-10">
                        <span>Your cart is empty.</span>
                    </div>
                ) : (
                    <>
                        <ul>
                            {cartItems.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex items-center justify-between py-4 border-b last:border-b-0"
                                >
                                    <div className="flex-1">
                                        <div className="font-semibold text-gray-900">{item.title}</div>
                                        <div className="text-sm text-gray-500">
                                            USD {item.price.toFixed(2)} each
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {/* Quantity controls */}
                                        <button
                                            className="px-2 py-1 rounded-full bg-gray-100 text-xl font-bold"
                                            onClick={() =>
                                                updateQuantity(item.id, Math.max(1, item.quantity - 1))
                                            }
                                            aria-label="Decrease quantity"
                                        >
                                            –
                                        </button>
                                        <span className="w-8 text-center text-lg font-semibold">
                    {item.quantity}
                  </span>
                                        <button
                                            className="px-2 py-1 rounded-full bg-gray-100 text-xl font-bold"
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>
                                    </div>
                                    {/* Subtotal */}
                                    <div className="w-24 text-right font-bold text-violet-700">
                                        USD {(item.price * item.quantity).toFixed(2)}
                                    </div>
                                    {/* Remove item */}
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="ml-4 text-gray-400 hover:text-red-500"
                                        aria-label="Remove item"
                                    >
                                        <svg
                                            width={20}
                                            height={20}
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="text-xl font-bold text-gray-900">
                                Total: <span className="text-violet-700">USD {total.toFixed(2)}</span>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={clearCart}
                                    className="bg-gray-100 px-5 py-2 rounded-lg text-gray-700 font-medium hover:bg-gray-200 transition"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        </div>
                    </>
                )}

                {/* Always show the Continue Shopping button */}
                <div className="mt-8 flex justify-end">
                    <button
                        onClick={() => router.push("/")}
                        className="bg-violet-700 text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-violet-800 transition"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    );
}
