"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    const { cart } = useCart();

    return (
        <nav className="sticky top-0 z-50
                        bg-white dark:bg-gray-900
                        border-b border-gray-200 dark:border-gray-700
                        px-6 py-4 flex justify-between items-center">

            <div className="flex gap-6 font-medium">
                <Link href="/">Home</Link>
                <Link href="/products">Products</Link>
                <Link href="/search">Search</Link>
                <Link href="/cart">Cart ({cart.length})</Link>
            </div>

            <ThemeToggle />
        </nav>

    );
}
