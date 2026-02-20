"use client";

import { useCart } from "../../context/CartContext";

export default function AddToCartButton({ product }: { product: any }) {
    const { addToCart } = useCart();

    return (
        <button
            onClick={() =>
                addToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                })
            }
            className="bg-blue-600 hover:bg-blue-700 
                       hover:scale-105 transition-all duration-200
                       text-white px-6 py-3 rounded-lg text-lg"
        >
            Add to Cart
        </button>
    );
}