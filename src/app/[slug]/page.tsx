"use client"

import { useState } from "react"
import Link from "next/link"
import { Store, Search, ShoppingCart, Menu, X, Share2, Copy, Heart } from "lucide-react"

export default function TenantStorefront() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Mock data
  const tenantName = "Fashion Hub"
  const tenantSlug = "fashionhub"

  const categories = [
    { name: "All", count: 156 },
    { name: "Tops", count: 45 },
    { name: "Bottoms", count: 38 },
    { name: "Dresses", count: 28 },
    { name: "Accessories", count: 25 },
  ]

  const products = [
    { id: 1, name: "Cotton Summer Top", price: 599, originalPrice: 899, category: "Tops", featured: true },
    { id: 2, name: "Denim Jeans Slim Fit", price: 1299, originalPrice: 1999, category: "Bottoms", featured: true },
    { id: 3, name: "Floral Print Dress", price: 1599, originalPrice: 2499, category: "Dresses", featured: false },
    { id: 4, name: "Leather Handbag", price: 899, originalPrice: 1299, category: "Accessories", featured: true },
    { id: 5, name: "Running Shoes", price: 1999, originalPrice: 2999, category: "Shoes", featured: false },
    { id: 6, name: "Casual Shirt", price: 799, originalPrice: 1199, category: "Tops", featured: false },
    { id: 7, name: "Maxi Dress", price: 1899, originalPrice: 2799, category: "Dresses", featured: true },
    { id: 8, name: "Sunglasses", price: 499, originalPrice: 799, category: "Accessories", featured: false },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">{tenantName}</span>
                <p className="text-xs text-gray-500">by SellKaro</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-blue-600">Home</a>
              <a href="#products" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Products</a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">About</a>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent outline-none text-sm w-48"
                />
              </div>
              <button className="p-2 text-gray-600 hover:text-blue-600 relative">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">0</span>
              </button>
              <button className="p-2 text-gray-600 hover:text-blue-600 relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">0</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4">
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2 mb-4">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="bg-transparent outline-none text-sm flex-1"
              />
            </div>
            <nav className="space-y-2">
              <a href="#" className="block py-2 text-sm font-medium text-blue-600">Home</a>
              <a href="#products" className="block py-2 text-sm font-medium text-gray-600">Products</a>
              <a href="#" className="block py-2 text-sm font-medium text-gray-600">About</a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-500 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Shop the Latest Fashion Trends
              </h1>
              <p className="text-blue-100 text-lg mb-6">
                Discover amazing products at unbeatable prices. Browse our catalogues and share with friends on WhatsApp!
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#products" className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
                  Shop Now
                </a>
                <button className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors">
                  Share on WhatsApp
                </button>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white/10 backdrop-blur rounded-xl aspect-square flex items-center justify-center">
                  <span className="text-white/50 font-semibold">Product {i}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Store URL Banner */}
      <div className="bg-gray-900 text-white py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Store className="w-4 h-4" />
            <span className="font-mono text-sm">{tenantSlug}.sellkaro.com</span>
          </div>
          <button className="flex items-center gap-2 text-sm hover:text-blue-300 transition-colors">
            <Copy className="w-4 h-4" />
            Copy Link
          </button>
        </div>
      </div>

      {/* Categories */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 overflow-x-auto pb-4">
            {categories.map((cat, i) => (
              <button
                key={i}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  i === 0 
                    ? "bg-blue-600 text-white" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Products</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className={`bg-gradient-to-br from-gray-200 to-gray-300 aspect-square flex items-center justify-center relative`}>
                  {product.featured && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">Featured</span>
                  )}
                  <span className="text-gray-400">Image</span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-blue-600">Rs.{product.price}</span>
                    <span className="text-sm text-gray-400 line-through">Rs.{product.originalPrice}</span>
                    <span className="text-xs text-green-600 font-medium">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-1">
                      <ShoppingCart className="w-4 h-4" />
                      Add
                    </button>
                    <button className="p-2 border border-gray-200 rounded-lg hover:border-red-300 hover:text-red-500 transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="p-2 border border-gray-200 rounded-lg hover:border-green-300 hover:text-green-500 transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <button className="px-6 py-3 border-2 border-gray-300 text-gray-600 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
              Load More Products
            </button>
          </div>
        </div>
      </section>

      {/* Share CTA */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-500 to-green-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Share This Store with Friends</h2>
          <p className="text-green-100 mb-6">Let your friends know about this amazing store!</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors flex items-center gap-2">
              Share on WhatsApp
            </button>
            <button className="bg-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-colors flex items-center gap-2">
              <Copy className="w-5 h-5" />
              Copy Store Link
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center">
                <Store className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-white">{tenantName}</span>
            </div>
            <p className="text-sm">Powered by <span className="text-blue-400 font-semibold">SellKaro</span></p>
          </div>
        </div>
      </footer>
    </div>
  )
}