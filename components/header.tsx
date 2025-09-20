"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Search, ShoppingCart, Heart, User, Menu, X, ChevronDown, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [isScrolled, setIsScrolled] = useState(false)

  const { user, logout } = useAuth()
  const { getTotalItems } = useCart()
  const { items: wishlistItems } = useWishlist()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const productCategories = [
    {
      title: "Display",
   
    },
    {
      title: "Battery",
      
    },
    
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
        isScrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      <div className="flex items-center justify-between px-[30px] bg-primary h-[100px]">
          {/* Logo */}
          <Image
              src="/logo.png"
              alt="Genius Technology"
              width={150}
              height={90}
              className=""
            />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center text-white ml-[30px]">
            <Link href="/" className="nav-link px-[10px] py-[5px] flex flex-col items-center">
              <span className="relative inline-block">
                HOME
                {pathname === "/" && (
                    <span className="absolute left-0 right-0 bg-white" style={{ marginTop: '5px', bottom: '-10px', height: '4px', borderRadius: '4px', width: '100%' }}></span>
                )}
              </span>
            </Link>

            <div className="relative">
              <button 
              onClick={() => setIsProductsOpen(!isProductsOpen)}
              className="nav-link flex items-center px-[10px] py-[5px]"
              >
              <span className="relative inline-block">
                OUR PRODUCTS
                {pathname.startsWith("/products") && (
                <span className="absolute left-0 right-0 bg-white" style={{ marginTop: '5px', bottom: '-10px', height: '4px', borderRadius: '4px', width: '100%' }}></span>
                )}
              </span>
              <ChevronDown size={16} className="ml-1" />
              </button>

              {/* Dropdown Menu */}
              {isProductsOpen && (
              <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg mt-2 py-2 animate-fade-in">
                <Link 
                href="/products/display" 
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-500"
                onClick={() => setIsProductsOpen(false)}
                >
                Display
                </Link>
                <Link 
                href="/products/battery" 
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-orange-500"
                onClick={() => setIsProductsOpen(false)}
                >
                Battery
                </Link>
              </div>
              )}
            </div>

            <Link href="/corporate" className="nav-link px-[10px] py-[5px] flex flex-col items-center">
              <span className="relative inline-block">
                CORPORATE ORDERS
                {pathname === "/corporate" && (
                  <span className="absolute left-0 right-0 bg-white" style={{ marginTop: '5px', bottom: '-5px', height: '4px', borderRadius: '4px', width: '100%' }}></span>
                )}
              </span>
            </Link>
            <Link href="/join" className="nav-link px-[10px] py-[5px] flex flex-col items-center">
              <span className="relative inline-block">
                JOIN WITH US
                {pathname === "/join" && (
                      <span className="absolute left-0 right-0 bg-white" style={{ marginTop: '5px', bottom: '-10px', height: '4px', borderRadius: '4px', width: '100%' }}></span>
                )}
              </span>
            </Link>
            <Link href="/about" className="nav-link px-[10px] py-[5px] flex flex-col items-center">
            <span className="relative inline-block">
              ABOUT US
              {pathname === "/about" && (
                    <span className="absolute left-0 right-0 bg-white" style={{ marginTop: '5px', bottom: '-10px', height: '4px', borderRadius: '4px', width: '100%' }}></span>
              )}
              </span>
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden bg-white rounded-full md:flex items-center flex-1 px-[24px] max-w-md mx-8">
            <div className="relative w-full flex items-center">
              <Sparkles size={20} color="#004AAD" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2 bg-white/0 border-none rounded-full "
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors duration-200">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Header Icons */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative p-2 hover:bg-white-100 rounded-full transition-colors duration-200"
            >
              <Heart size={24} className="text-white hover:text-[#004AAD]" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors duration-200">
              <ShoppingCart size={24} className="text-white hover:text-[#004AAD]" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {/* User Account */}
            <div className="relative group">
              <button
                className="p-2 hover:bg-white-100 rounded-full transition-colors duration-200"
                title="User Account"
              >
                <User size={24} className="text-white hover:text-[#004AAD]" />
              </button>

              {/* User Dropdown */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-lg rounded-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {user ? (
                  <>
                    
                    <Link href="/my-account" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      My Account
                    </Link>
                    
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      Sign In
                    </Link>
                    <Link href="/register" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t animate-fade-in">
            <div className="py-4 space-y-4">
              {/* Mobile Search */}
              <div className="px-4">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-4 pr-12 py-2 border-2 border-gray-200 rounded-full"
                  />
                  <Search size={20} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              {/* Mobile Navigation */}
              <nav className="px-4 space-y-2">
                <Link href="/" className="block py-2 text-gray-700 hover:text-orange-500">
                  HOME
                </Link>
                <Link href="/products" className="block py-2 text-gray-700 hover:text-orange-500">
                  OUR PRODUCTS
                </Link>
                <Link href="/corporate" className="block py-2 text-gray-700 hover:text-orange-500">
                  CORPORATE ORDERS
                </Link>
                <Link href="/join" className="block py-2 text-gray-700 hover:text-orange-500">
                  JOIN WITH US
                </Link>
                <Link href="/about" className="block py-2 text-gray-700 hover:text-orange-500">
                  ABOUT US
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .nav-link {
          @apply text-gray-700 font-semibold hover:text-orange-500 transition-colors duration-200 relative;
        }
        .nav-link:hover::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(to right, #ff6b35, #f7931e);
          border-radius: 2px;
        }
      `}</style>
    </header>
  )
}