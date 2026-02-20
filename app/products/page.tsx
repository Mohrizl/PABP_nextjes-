import Link from "next/link";

async function getProducts() {
    const res = await fetch("https://dummyjson.com/products", {
        cache: "no-store",
    });
    return res.json();
}

export default async function ProductsPage() {
    const data = await getProducts();

    return (
        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 text-center">
                Products
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.products.map((product: any) => (
                    <Link key={product.id} href={`/products/${product.id}`}>
                        <div
                            className="rounded-xl p-5 shadow-md 
                                       hover:shadow-2xl hover:scale-105 
                                       transition-all duration-300 cursor-pointer
                                       bg-white dark:bg-gray-800 
                                       border border-gray-100 dark:border-gray-700"
                        >
                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="w-full h-48 object-cover rounded mb-4"
                            />

                            <h2 className="font-semibold text-lg mb-2">
                                {product.title}
                            </h2>

                            <p className="text-gray-600 dark:text-gray-300 mb-2 line-clamp-2">
                                {product.description}
                            </p>

                            <p className="text-blue-600 font-bold text-lg">
                                ${product.price}
                            </p>

                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                Free shipping available
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}