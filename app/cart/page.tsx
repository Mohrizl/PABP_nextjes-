"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
    const { cart, increaseQty, decreaseQty } = useCart();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="p-8 max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 text-center">
                Shopping Cart
            </h1>

            {cart.length === 0 ? (
                <div className="text-center py-12">
                    <h2 className="text-2xl font-semibold mb-3">
                        Your cart is empty
                    </h2>

                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        You have not added any products yet.
                    </p>

                    <Link
                        href="/products"
                        className="inline-block px-5 py-2.5 
                                   bg-blue-600 text-white rounded-lg 
                                   hover:bg-blue-700 transition"
                    >
                        Browse Products
                    </Link>
                </div>
            ) : (
                <>
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white dark:bg-gray-800
                                       shadow-lg rounded-xl p-5 mb-4
                                       border border-gray-200 dark:border-gray-700
                                       flex justify-between items-center"
                        >
                            <div>
                                <h2 className="font-semibold text-lg">
                                    {item.title}
                                </h2>
                                <p className="text-blue-600 font-bold">
                                    ${item.price}
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => decreaseQty(item.id)}
                                    className="bg-gray-200 dark:bg-gray-700 
                                               px-3 py-1 rounded 
                                               hover:scale-110 transition"
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    onClick={() => increaseQty(item.id)}
                                    className="bg-gray-200 dark:bg-gray-700 
                                               px-3 py-1 rounded 
                                               hover:scale-110 transition"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}

                    <div
                        className="mt-8 p-6
                                   bg-white dark:bg-gray-800
                                   rounded-xl shadow-lg
                                   border border-gray-200 dark:border-gray-700"
                    >
                        <div className="text-right text-2xl font-bold">
                            Total: ${total.toFixed(2)}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}