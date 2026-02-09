import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Search, User, LogOut } from "lucide-react";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { useState } from "react";

export default function Home() {
  const { user, isAuthenticated, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation Header */}
      <header className="border-b border-gray-200 sticky top-0 z-40 bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/">
              <a className="text-2xl font-bold tracking-tight text-gray-900 hover:text-gray-700">
                O'Couture
              </a>
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Right Navigation */}
            <div className="flex items-center gap-4">
              <Link href="/cart">
                <a className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <ShoppingBag className="h-6 w-6 text-gray-900" />
                </a>
              </Link>

              {isAuthenticated ? (
                <>
                  <Link href="/account">
                    <a className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <User className="h-6 w-6 text-gray-900" />
                    </a>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-sm text-gray-600 hover:text-gray-900 transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <a
                  href={getLoginUrl()}
                  className="text-sm text-gray-600 hover:text-gray-900 transition"
                >
                  Login
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Elegance Redefined
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Discover our curated collection of premium clothing designed for the modern, sophisticated individual.
            </p>
            <Link href="/shop">
              <a>
                <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white">
                  Explore Collection
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["Women's Wear", "Men's Wear", "Accessories"].map((category) => (
              <Link key={category} href={`/shop?category=${category.toLowerCase().replace("'", "")}`}>
                <a className="group">
                  <div className="bg-gray-200 aspect-square rounded-lg mb-4 group-hover:bg-gray-300 transition">
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      {category}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition">
                    {category}
                  </h3>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-auto">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">O'Couture</h3>
              <p className="text-gray-400 text-sm">Premium clothing for the discerning individual.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Women's Wear</a></li>
                <li><a href="#" className="hover:text-white transition">Men's Wear</a></li>
                <li><a href="#" className="hover:text-white transition">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 O'Couture. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
