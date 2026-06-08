"use client";

import { useState } from "react";
import {
  Store,
  Search,
  ShoppingCart,
  Menu,
  X,
  Share2,
  Copy,
  Heart,
} from "lucide-react";

interface Props {
  tenantName: string;
  tenantSlug: string;
}

export default function SellerStorefront({
  tenantName,
  tenantSlug,
}: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "All", count: 156 },
    { name: "Tops", count: 45 },
    { name: "Bottoms", count: 38 },
    { name: "Dresses", count: 28 },
    { name: "Accessories", count: 25 },
  ];

  const products = [
    { id: 1, name: "Cotton Summer Top", price: 599, originalPrice: 899, category: "Tops", featured: true },
    { id: 2, name: "Denim Jeans Slim Fit", price: 1299, originalPrice: 1999, category: "Bottoms", featured: true },
    { id: 3, name: "Floral Print Dress", price: 1599, originalPrice: 2499, category: "Dresses", featured: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">

            {/* STORE NAME */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>

              <div>
                <span className="text-xl font-bold text-gray-900">
                  {tenantName}
                </span>
                <p className="text-xs text-gray-500">by QuickSell</p>
              </div>
            </div>

            {/* SLUG DISPLAY */}
            <div className="hidden md:block text-sm font-mono text-gray-500">
              {tenantSlug}.quicksell.com
            </div>

          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold">{tenantName}</h1>
        <p className="mt-2 text-white/80">
          Welcome to {tenantName} store
        </p>
      </section>

      {/* PRODUCTS (STATIC FOR NOW) */}
      <section className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl font-bold mb-4">Products</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm">
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-blue-600 font-bold">Rs {p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-sm text-gray-500 py-6">
        Powered by QuickSell
      </footer>
    </div>
  );
}