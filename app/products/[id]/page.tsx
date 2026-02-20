import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "./AddToCartButton";

async function getProduct(id: string) {
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
        next: { revalidate: 60 },
    });

    if (!res.ok) return null;
    return res.json();
}

export default async function ProductDetail({
    params,
}: {
    params: { id: string };
}) {
    const product = await getProduct(params.id);

    if (!product) return notFound();

    return (
        <div className="p-8 max-w-4xl mx-auto">

            <Link
                href="/products"
                className="inline-block mb-6 text-blue-600 hover:underline"
            >
                ← Back to Products
            </Link>

            <div
                className="rounded-xl p-8 shadow-xl
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700"
            >
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-80 object-cover rounded-lg mb-6"
                />

                <h1 className="text-4xl font-bold mb-4">
                    {product.title}
                </h1>

                <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {product.description}
                </p>

                <p className="text-2xl font-bold text-blue-600 mb-6">
                    ${product.price}
                </p>

                <AddToCartButton product={product} />
            </div>
        </div>
    );
}
