"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Search</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full p-3 rounded-lg border
        bg-white dark:bg-gray-800
        border-gray-300 dark:border-gray-600
        text-gray-900 dark:text-white
        placeholder-gray-400 dark:placeholder-gray-500 mb-6"
      />

      {filtered.map((product) => (
        <Link key={product.id} href={`/products/${product.id}`}>
          <div
            className="bg-white dark:bg-gray-800
            p-4 mb-3 rounded shadow hover:shadow-lg
            border border-gray-200 dark:border-gray-700
            cursor-pointer"
          >
            <h2>{product.title}</h2>
          </div>
        </Link>
      ))}
    </div>
  );
}
