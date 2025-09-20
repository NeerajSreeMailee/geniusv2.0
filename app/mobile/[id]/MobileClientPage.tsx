"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { ChevronLeft, ChevronRight, Star, Heart, ShoppingCart } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useWishlist } from "@/contexts/wishlist-context"
import useMobileCollection from "@/lib/firebase-hooks"

interface MobilePageProps {
  mobileId: string
}

export default function MobileClientPage({ mobileId }: MobilePageProps) {
  console.log('MobileClientPage - Mobile ID from props:', mobileId)
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const { mobile, loading, error } = useMobileCollection(mobileId)
  const { addItem } = useCart()
  const { addItem: addToWishlist, isInWishlist } = useWishlist()
  const { toast } = useToast()

  const handleAddToCart = () => {
    if (mobile) {
      const productName = mobile.name || mobile.Name || mobile.title || mobile.Title || mobile.id || 'Unnamed Product'
      addItem({
        id: mobile.id,
        productId: mobile.id,
        name: productName,
        price: mobile.price || mobile.Price || mobile.salePrice || mobile.SalePrice || 0,
        image: mobile.images?.[0] || mobile.image || mobile.Image || "/placeholder.svg",
        maxQuantity: mobile.stock || mobile.Stock || 10,
      })
      toast({
        title: "Added to Cart",
        description: `${productName} has been added to your cart.`,
      })
    }
  }

  const handleAddToWishlist = () => {
    if (mobile) {
      const productName = mobile.name || mobile.Name || mobile.title || mobile.Title || mobile.id || 'Unnamed Product'
      const productPrice = mobile.price || mobile.Price || mobile.salePrice || mobile.SalePrice || 0
      const productImage = mobile.images?.[0] || mobile.image || mobile.Image || "/placeholder.svg"
      
      console.log('Adding to wishlist:', {
        id: mobile.id,
        name: productName,
        price: productPrice,
        image: productImage
      })
      
      addToWishlist({
        id: mobile.id,
        productId: mobile.id,
        name: productName,
        price: productPrice,
        image: productImage,
      })
      toast({
        title: isInWishlist(mobile.id) ? "Removed from Wishlist" : "Added to Wishlist",
        description: `${productName} has been ${isInWishlist(mobile.id) ? "removed from" : "added to"} your wishlist.`,
      })
    } else {
      console.error('Cannot add to wishlist: mobile data is null')
      toast({
        title: "Error",
        description: "Unable to add product to wishlist. Please try again.",
        variant: "destructive"
      })
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
            <div className="h-96 bg-gray-200 rounded-lg"></div>
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/3"></div>
              <div className="h-24 bg-gray-200 rounded"></div>
              <div className="h-12 bg-gray-200 rounded"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-lg text-gray-600 mb-8">{error}</p>
          <Link href="/">
            <Button size="lg">Go Back Home</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  if (!mobile && !loading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Mobile Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">
            The mobile device you are looking for does not exist or has been removed.
          </p>
          <Link href="/">
            <Button size="lg">Go Back Home</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  if (!mobile) {
    return null; // This will only happen during loading
  }

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: mobile.Brand || mobile.Category || mobile.category || "Mobile", href: `/brand/${(mobile.Brand || mobile.Category || mobile.category || '').toLowerCase().replace(/\s+/g, '-')}` },
    { name: mobile.name || mobile.Name || mobile.title || mobile.Title || mobile.id || 'Product', href: `/mobile/${mobile.id}` },
  ]

  // Get images array - handle both single image and array of images with better fallbacks
  const images = (() => {
    if (mobile.images && Array.isArray(mobile.images) && mobile.images.length > 0) {
      return mobile.images
    } else if (mobile.images && !Array.isArray(mobile.images)) {
      return [mobile.images]
    } else if (mobile.image) {
      return [mobile.image]
    } else if (mobile.Image) {
      return [mobile.Image]
    } else if (mobile.photo) {
      return [mobile.photo]
    } else if (mobile.thumbnail) {
      return [mobile.thumbnail]
    }
    return ["/placeholder.svg"]
  })()

  // Calculate prices with better fallbacks
  const salePrice = mobile.price || mobile.Price || mobile.salePrice || mobile.SalePrice || mobile.currentPrice || 0
  const originalPrice = mobile.originalPrice || mobile.OriginalPrice || mobile.mrp || mobile.MRP || mobile.listPrice || (salePrice > 0 ? Math.round(salePrice * 1.4) : 0)
  const discount = originalPrice > salePrice && salePrice > 0 ? Math.round(((originalPrice - salePrice) / originalPrice) * 100) : 0

  return (
    <div className="flex flex-col min-h-screen bg-background pt-24">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          {breadcrumbs.map((item, index) => (
            <div key={item.href} className="flex items-center">
              {index > 0 && <span className="mx-2">/</span>}
              <Link href={item.href} className={index === breadcrumbs.length - 1 ? "text-gray-900 font-medium" : "hover:text-blue-600"}>
                {item.name}
              </Link>
            </div>
          ))}
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Side - Image Gallery */}
          <div className="lg:col-span-1 flex flex-row lg:flex-col gap-2">
            {images.map((image: string, idx: number) => (
              <button
                key={idx}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-16 h-16 lg:w-12 lg:h-12 border-2 rounded-md overflow-hidden flex-shrink-0 ${
                  idx === selectedImageIndex ? 'border-blue-500' : 'border-gray-200'
                }`}
              >
                <img src={image || "/placeholder.svg"} alt={`${mobile.name || mobile.Name || mobile.title || mobile.Title || mobile.id} ${idx + 1}`} className="object-cover w-full h-full" />
              </button>
            ))}
          </div>

          {/* Center - Main Image */}
          <div className="lg:col-span-5">
            <div className="relative w-full h-[400px] lg:h-[500px] bg-gray-50 rounded-lg flex items-center justify-center border">
              <img 
                src={images[selectedImageIndex] || "/placeholder.svg"} 
                alt={mobile.name || mobile.Name || mobile.title || mobile.Title || mobile.id || 'Product'} 
                className="object-contain w-full h-full p-4" 
              />
              {/* Navigation arrows */}
              {images.length > 1 && (
                <>
                  <button 
                    onClick={() => setSelectedImageIndex(prev => prev > 0 ? prev - 1 : images.length - 1)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center shadow-sm hover:bg-gray-50"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button 
                    onClick={() => setSelectedImageIndex(prev => prev < images.length - 1 ? prev + 1 : 0)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center shadow-sm hover:bg-gray-50"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Side - Product Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-blue-900 mb-2">
                {mobile.name || mobile.Name || mobile.title || mobile.Title || mobile.id || 'Unnamed Product'}
              </h1>
              <p className="text-sm text-gray-600">Best Price, EMI, Deals, Reviews</p>
              
              {/* Brand */}
              {(mobile.Brand || mobile.brand || mobile.Category) && (
                <p className="text-lg text-gray-700 font-semibold mt-2">
                  Brand: {mobile.Brand || mobile.brand || mobile.Category}
                </p>
              )}
              
              {/* Model / SKU */}
              {(mobile.model || mobile.Model || mobile.sku || mobile.SKU) && (
                <p className="text-sm text-gray-600 mt-1">
                  Model: {mobile.model || mobile.Model || mobile.sku || mobile.SKU}
                </p>
              )}
              
              {/* Category */}
              {(mobile.category || mobile.Category) && (
                <p className="text-sm text-gray-600 mt-1">
                  Category: {mobile.category || mobile.Category}
                </p>
              )}
              
              {/* Availability Status */}
              {(mobile.stock || mobile.Stock) && (
                <p className={`text-sm mt-1 font-medium ${
                  (mobile.stock || mobile.Stock) > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {(mobile.stock || mobile.Stock) > 0 ? 'In Stock' : 'Out of Stock'}
                  {(mobile.stock || mobile.Stock) > 0 && ` (${mobile.stock || mobile.Stock} available)`}
                </p>
              )}
              
              {/* Price */}
              <div className="flex items-center gap-4 mt-4">
                <span className="text-3xl font-bold text-blue-900">₹{salePrice.toLocaleString()}</span>
                {originalPrice > salePrice && (
                  <>
                    <span className="text-lg text-gray-500 line-through">₹{originalPrice.toLocaleString()}</span>
                    <span className="text-sm text-green-600 font-semibold bg-green-100 px-2 py-1 rounded">
                      {discount}% Off
                    </span>
                  </>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={`${
                      i < Math.floor(mobile.rating || mobile.Rating || 4.0) 
                        ? "fill-yellow-400 text-yellow-400" 
                        : "text-gray-300"
                    }`} />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  ({mobile.rating || mobile.Rating || 4.0}) {mobile.reviewCount || mobile.ReviewCount || mobile.reviews || 0} reviews
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-md">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-1 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-4 py-1 border-x">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => Math.min(mobile.stock || mobile.Stock || 10, q + 1))}
                  className="px-3 py-1 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
              {(mobile.stock || mobile.Stock) && (
                <span className="text-sm text-gray-600">({mobile.stock || mobile.Stock} in stock)</span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button size="lg" className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleAddToCart}>
                <ShoppingCart className="mr-2" size={18} />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg" onClick={handleAddToWishlist}>
                <Heart className={`mr-2 ${isInWishlist(mobile.id) ? "fill-red-500 text-red-500" : ""}`} size={18} />
                {isInWishlist(mobile.id) ? "In Wishlist" : "Wishlist"}
              </Button>
            </div>

            {/* Delivery */}
            <div>
              <span className="text-sm font-semibold block mb-2">Delivery</span>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter Pincode" 
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
                />
                <Button variant="outline" size="sm">Check</Button>
              </div>
            </div>

            {/* Available Offers */}
            <div>
              <span className="text-sm font-semibold block mb-2">Available Offers</span>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>No Cost EMI available on select cards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>Bank Offer: 10% off on HDFC Bank cards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>Exchange Offer: Get extra ₹5000 off on exchange</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600">•</span>
                  <span>Corporate Discounts Available</span>
                </li>
              </ul>
            </div>

            {/* Product Description */}
            <div>
              <span className="text-sm font-semibold block mb-2">Product Description</span>
              <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg max-h-48 overflow-y-auto">
                {mobile.description || mobile.Description || mobile.details || mobile.Details || "No description available."}
              </div>
            </div>

            {/* Features */}
            {(mobile.features || mobile.Features) && (mobile.features || mobile.Features).length > 0 && (
              <div>
                <span className="text-sm font-semibold block mb-2">Key Features</span>
                <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                  <ul className="space-y-2">
                    {(mobile.features || mobile.Features || []).map((feature: string, index: number) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-green-600 mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Additional Information */}
            {(mobile.warranty || mobile.Warranty || mobile.support || mobile.Support || mobile.weight || mobile.Weight || mobile.dimensions || mobile.Dimensions) && (
              <div>
                <span className="text-sm font-semibold block mb-2">Additional Information</span>
                <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg space-y-2">
                  {(mobile.warranty || mobile.Warranty) && (
                    <div className="flex justify-between py-1 border-b border-gray-200">
                      <span className="font-medium">Warranty:</span>
                      <span>{mobile.warranty || mobile.Warranty}</span>
                    </div>
                  )}
                  {(mobile.weight || mobile.Weight) && (
                    <div className="flex justify-between py-1 border-b border-gray-200">
                      <span className="font-medium">Weight:</span>
                      <span>{mobile.weight || mobile.Weight}</span>
                    </div>
                  )}
                  {(mobile.dimensions || mobile.Dimensions) && (
                    <div className="flex justify-between py-1 border-b border-gray-200">
                      <span className="font-medium">Dimensions:</span>
                      <span>{mobile.dimensions || mobile.Dimensions}</span>
                    </div>
                  )}
                  {(mobile.support || mobile.Support) && (
                    <div className="flex justify-between py-1">
                      <span className="font-medium">Support:</span>
                      <span>{mobile.support || mobile.Support}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Specifications */}
            {(mobile.specifications || mobile.Specifications) && Object.keys(mobile.specifications || mobile.Specifications || {}).length > 0 && (
              <div>
                <span className="text-sm font-semibold block mb-2">Specifications</span>
                <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {Object.entries(mobile.specifications || mobile.Specifications || {}).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-1 border-b border-gray-200 last:border-b-0">
                      <span className="font-medium">{key}:</span>
                      <span>{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Complete Product Information */}
            <div>
              <span className="text-sm font-semibold block mb-2">Complete Product Information</span>
              <div className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg max-h-96 overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(mobile || {}).map(([key, value]) => {
                    // Skip certain fields that are already displayed prominently or are internal
                    if (['id', 'images', 'specifications', 'features', 'name', 'description', 'price', 'originalPrice', 'rating', 'reviewCount'].includes(key)) {
                      return null
                    }
                    
                    // Handle different types of values
                    let displayValue = ''
                    if (value === null || value === undefined || value === '') {
                      return null // Skip empty fields
                    } else if (typeof value === 'object') {
                      if (Array.isArray(value)) {
                        if (value.length === 0) return null // Skip empty arrays
                        displayValue = value.join(', ')
                      } else if (value instanceof Date) {
                        displayValue = value.toLocaleDateString()
                      } else {
                        try {
                          displayValue = JSON.stringify(value, null, 2)
                        } catch {
                          displayValue = '[Object]'
                        }
                      }
                    } else if (typeof value === 'boolean') {
                      displayValue = value ? 'Yes' : 'No'
                    } else if (typeof value === 'number') {
                      displayValue = value.toString()
                    } else {
                      displayValue = String(value)
                    }
                    
                    // Format field name nicely
                    const formattedKey = key
                      .replace(/([A-Z])/g, ' $1') // Add space before capital letters
                      .replace(/^./, str => str.toUpperCase()) // Capitalize first letter
                      .replace(/\b\w/g, str => str.toUpperCase()) // Capitalize each word
                    
                    return (
                      <div key={key} className="flex flex-col py-2 border-b border-gray-200 last:border-b-0">
                        <span className="font-medium text-gray-800">
                          {formattedKey}:
                        </span>
                        <span className="text-gray-600 mt-1 break-words">
                          {displayValue}
                        </span>
                      </div>
                    )
                  }).filter(Boolean)}
                  
                  {/* Show message if no additional fields */}
                  {Object.entries(mobile || {}).filter(([key, value]) => 
                    !['id', 'images', 'specifications', 'features', 'name', 'description', 'price', 'originalPrice', 'rating', 'reviewCount'].includes(key) &&
                    value !== null && value !== undefined && value !== ''
                  ).length === 0 && (
                    <div className="col-span-2 text-center text-gray-500 py-4">
                      No additional product information available
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Technical Details Section */}
            
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}