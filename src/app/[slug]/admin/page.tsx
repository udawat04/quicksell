"use client"

import { useState } from "react"
import Link from "next/link"
import { LayoutDashboard, Package, FolderOpen, Settings, Plus, Edit, Trash2, Share2, Copy, ExternalLink, LogOut, Menu, X, Bell, Search, Store, Link as LinkIcon } from "lucide-react"

export default function TenantAdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Mock data
  const tenantName = "Fashion Hub"
  const tenantSlug = "fashionhub"

  const stats = [
    { label: "Total Catalogues", value: "12", icon: FolderOpen },
    { label: "Total Products", value: "156", icon: Package },
    { label: "Total Shares", value: "2,345", icon: Share2 },
    { label: "WhatsApp Views", value: "15,678", icon: Share2 },
  ]

  const catalogues = [
    { id: 1, name: "Summer Collection 2025", slug: "summer-2025", products: 45, shares: 234, views: 1234, public: true },
    { id: 2, name: "Winter Essentials", slug: "winter-essentials", products: 38, shares: 189, views: 987, public: true },
    { id: 3, name: "New Arrivals", slug: "new-arrivals", products: 22, shares: 156, views: 765, public: true },
    { id: 4, name: "Best Sellers", slug: "best-sellers", products: 51, shares: 412, views: 2345, public: true },
  ]

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Catalogues", icon: FolderOpen },
    { name: "Products", icon: Package },
    { name: "Store Settings", icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-64" : "w-20"} bg-white border-r border-gray-200 flex flex-col transition-all duration-300 fixed h-full z-10`}>
        {/* Tenant Logo & Name */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">{tenantName.charAt(0)}</span>
            </div>
            {sidebarOpen && (
              <div>
                <span className="text-lg font-bold text-gray-900">{tenantName}</span>
                <p className="text-xs text-gray-500">Tenant Admin</p>
              </div>
            )}
          </div>
          {sidebarOpen && (
            <div className="mt-3 px-2 py-1 bg-gray-100 rounded-lg flex items-center gap-2">
              <LinkIcon className="w-4 h-4 text-gray-500" />
              <span className="text-xs text-gray-600 font-mono">{tenantSlug}.sellkaro.com</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => (
            <button
              key={item.name}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <item.icon className="w-5 h-5" />
              {sidebarOpen && <span className="font-medium">{item.name}</span>}
            </button>
          ))}
        </nav>

        {/* View Store Button */}
        <div className="p-4 border-t border-gray-200">
          <Link 
            href={`/${tenantSlug}`}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium hover:opacity-90 transition-opacity justify-center"
          >
            <ExternalLink className="w-5 h-5" />
            {sidebarOpen && <span>View Store</span>}
          </Link>
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors">
            <LogOut className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 ${sidebarOpen ? "ml-64" : "ml-20"} transition-all duration-300`}>
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-500">Manage your store and catalogues</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-blue-500 outline-none w-64"
                />
              </div>
              <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">Store Admin</p>
                  <p className="text-xs text-gray-500">{tenantName}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <button className="bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl p-4 flex items-center gap-3 hover:opacity-90 transition-opacity">
              <Plus className="w-5 h-5" />
              <span className="font-semibold">New Catalogue</span>
            </button>
            <button className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3 hover:border-blue-500 transition-colors">
              <Package className="w-5 h-5 text-blue-600" />
              <span className="font-semibold text-gray-700">Add Product</span>
            </button>
            <button className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3 hover:border-green-500 transition-colors">
              <Share2 className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-gray-700">Share Store</span>
            </button>
            <button className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3 hover:border-purple-500 transition-colors">
              <ExternalLink className="w-5 h-5 text-purple-600" />
              <span className="font-semibold text-gray-700">View Store</span>
            </button>
          </div>

          {/* Catalogues List */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Your Catalogues</h2>
                <p className="text-sm text-gray-500">Manage and share your product catalogues</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                New Catalogue
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Catalogue</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Products</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Shares</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Views</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {catalogues.map((catalogue) => (
                    <tr key={catalogue.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                            <FolderOpen className="w-5 h-5 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{catalogue.name}</p>
                            <p className="text-xs text-gray-500 font-mono">/{catalogue.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{catalogue.products}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{catalogue.shares}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{catalogue.views}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                          catalogue.public ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}>
                          {catalogue.public ? "Public" : "Private"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Share2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                            <Copy className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Store Link Card */}
          <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold mb-1">Your Store Link</h3>
                <p className="text-blue-100">Share this link with your customers</p>
              </div>
              <div className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                <span className="font-mono text-lg">{tenantSlug}.sellkaro.com</span>
                <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors">
                  Share on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}