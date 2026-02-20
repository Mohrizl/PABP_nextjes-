import Link from "next/link";

export const revalidate = 60; // SSG + ISR

export default async function HomePage() {
  const res = await fetch("https://dummyjson.com/products?limit=6");
  const data = await res.json();

  return (
    <div className="max-w-6xl mx-auto p-8">

      {/* HERO SECTION */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-6">
          Modern E-Commerce Demo
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
          Demonstrating SSG, SSR, CSR and Global State Management
          using Next.js App Router.
        </p>

        <Link
          href="/products"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Browse Products
        </Link>
      </div>

      {/* FEATURED PRODUCTS */}
      <h2 className="text-2xl font-bold mb-8 text-center">
        Featured Products
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {data.products.map((product: any) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="p-6 rounded-xl shadow-md
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            hover:shadow-xl transition"
          >
            <h3 className="text-lg font-semibold mb-3">
              {product.title}
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {product.description}
            </p>

            <p className="mt-4 font-bold text-blue-600">
              ${product.price}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}