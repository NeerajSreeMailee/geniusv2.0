"use client"
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore"
import { useState, useEffect } from "react"

import { db } from "@/lib/firebase"
import type { Product } from "@/types"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button" // Fixed import path
import { ProductImageGallery } from "@/components/product-image-gallery"
import { ProductInfo } from "@/components/product-info"
import { ProductTabs } from "@/components/product-tabs"
import { RecentlyViewedProducts } from "@/components/recently-viewed-products"
import { RecommendedProducts } from "@/components/recommended-products"
import { RelatedProducts } from "@/components/related-products"
import { useRecentlyViewed } from "@/hooks/use-recently-viewed"
import { useComparison } from "@/contexts/comparison-context"
import { ProductComparisonTable } from "@/components/product-comparison-table"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"
import { ChevronLeft, ChevronRight, Star, Heart, ShoppingCart } from "lucide-react"

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductClientPage({ params }: ProductPageProps) {
  const productId = params.id
  const [product, setProduct] = useState<Product | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const { comparisonProductIds, setComparisonProducts, clearComparison } = useComparison()
  const [comparisonProductsData, setComparisonProductsData] = useState<Product[]>([])
  const { recentlyViewed, addRecentlyViewed } = useRecentlyViewed()
  const { toast } = useToast()

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true)
        const productRef = doc(db, "products", productId)
        const productSnap = await getDoc(productRef)

        if (!productSnap.exists()) {
          toast({
            title: "Product Not Found",
            description: "The product you are looking for does not exist.",
            variant: "destructive",
          })
          setError("Product not found")
          return
        }

        const fetchedProduct = {
          id: productSnap.id,
          ...productSnap.data(),
          createdAt: productSnap.data().createdAt?.toDate(),
          updatedAt: productSnap.data().updatedAt?.toDate(),
        } as Product
        setProduct(fetchedProduct)
        addRecentlyViewed(fetchedProduct)

        // Fetch related products
        const relatedProductsQuery = query(
          collection(db, "products"),
          where("category", "==", fetchedProduct.category),
          where("id", "!=", fetchedProduct.id),
        )
        const relatedProductsSnap = await getDocs(relatedProductsQuery)
        const fetchedRelatedProducts = relatedProductsSnap.docs
          .map((doc) => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate(),
            updatedAt: doc.data().updatedAt?.toDate(),
          }))
          .filter((p) => p.id !== fetchedProduct.id) as Product[]
        setRelatedProducts(fetchedRelatedProducts)
      } catch (err) {
        console.error("Error fetching product data:", err)
        setError("Failed to load product data.")
      } finally {
        setLoading(false)
      }
    }

    fetchProductData()
  }, [productId, addRecentlyViewed, toast])

  useEffect(() => {
    const fetchComparisonProducts = async () => {
      if (comparisonProductIds.length === 0) {
        setComparisonProductsData([])
        setComparisonProducts([])
        return
      }

      const fetchedProducts: Product[] = []
      for (const id of comparisonProductIds) {
        const productRef = doc(db, "products", id)
        const productSnap = await getDoc(productRef)
        if (productSnap.exists()) {
          fetchedProducts.push({
            id: productSnap.id,
            ...productSnap.data(),
            createdAt: productSnap.data().createdAt?.toDate(),
            updatedAt: productSnap.data().updatedAt?.toDate(),
          } as Product)
        }
      }
      setComparisonProductsData(fetchedProducts)
      setComparisonProducts(fetchedProducts)
    }

    fetchComparisonProducts()
  }, [comparisonProductIds, setComparisonProducts])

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

  if (error || !product) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">
            The product you are looking for does not exist or has been removed.
          </p>
          <Link href="/products">
            <Button size="lg">Continue Shopping</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: product.category, href: `/products?category=${product.category}` },
    { name: product.name, href: `/product/${product.id}` },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background">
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
            {product.images?.map((img, idx) => (
              <button
                key={img}
                onClick={() => setSelectedImageIndex(idx)}
                className={`w-16 h-16 lg:w-12 lg:h-12 border-2 rounded-md overflow-hidden flex-shrink-0 ${
                  idx === selectedImageIndex ? 'border-blue-500' : 'border-gray-200'
                }`}
              >
                <img src={img} alt={`${product.name} ${idx + 1}`} className="object-cover w-full h-full" />
              </button>
            ))}
          </div>

          {/* Center - Main Image */}
          <div className="lg:col-span-5">
            <div className="relative w-full h-[400px] lg:h-[500px] bg-gray-50 rounded-lg flex items-center justify-center border">
              <img 
                src={product.images?.[selectedImageIndex] || product.images?.[0]} 
                alt={product.name} 
                className="object-contain w-full h-full p-4" 
              />
              {product.images && product.images.length > 1 && (
                <>
                  <button 
                    onClick={() => setSelectedImageIndex(prev => prev > 0 ? prev - 1 : product.images!.length - 1)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white border border-gray-300 rounded-full w-8 h-8 flex items-center justify-center shadow-sm hover:bg-gray-50"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button 
                    onClick={() => setSelectedImageIndex(prev => prev < product.images!.length - 1 ? prev + 1 : 0)}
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
              <h1 className="text-2xl lg:text-3xl font-bold text-blue-900 mb-2">{product.name}</h1>
              <p className="text-sm text-gray-600">Best Price, EMI, Deals, Reviews</p>
              
              {/* Price */}
              <div className="flex items-center gap-4 mt-4">
                <span className="text-3xl font-bold text-blue-900">₹{product.price?.toLocaleString()}</span>
                {product.mrp && product.mrp > product.price && (
                  <>
                    <span className="text-lg text-gray-500 line-through">₹{product.mrp.toLocaleString()}</span>
                    <span className="text-sm text-green-600 font-semibold bg-green-100 px-2 py-1 rounded">
                      {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% Off
                    </span>
                  </>
                )}
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">(4.5) 1,234 reviews</span>
              </div>
            </div>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <span className="text-sm font-semibold block mb-2">Available Colors:</span>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button 
                      key={color} 
                      className="w-8 h-8 rounded-full border-2 border-gray-300 hover:border-blue-500" 
                      style={{ backgroundColor: color }} 
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Storage Options */}
            {product.storageOptions && product.storageOptions.length > 0 && (
              <div>
                <span className="text-sm font-semibold block mb-2">Storage:</span>
                <div className="flex gap-2 flex-wrap">
                  {product.storageOptions.map((storage) => (
                    <button 
                      key={storage}
                      className="px-4 py-2 border border-gray-300 rounded-md text-sm hover:border-blue-500 hover:bg-blue-50"
                    >
                      {storage}
                    </button>
                  ))}
                </div>
              </div>
            )}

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
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3 py-1 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button size="lg" className="flex-1 bg-blue-600 hover:bg-blue-700">
                <ShoppingCart className="mr-2" size={18} />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="mr-2" size={18} />
                Wishlist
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

            {/* Product Highlights */}
            <div>
              <span className="text-sm font-semibold block mb-2">Product Highlights</span>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>6.7" AMOLED Display with 120Hz refresh rate</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>Snapdragon 8 Gen 2 Processor</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>5000mAh Battery with 67W fast charging</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span>256GB Storage | 8GB RAM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-12">
          <ProductTabs product={product} />
        </div>

        {/* Product Sections */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <RelatedProducts products={relatedProducts} />
          </div>
        )}

        <div className="mt-12">
          <RecommendedProducts currentProductId={product.id} category={product.category} />
        </div>

        <div className="mt-12">
          <RecentlyViewedProducts currentProductId={product.id} />
        </div>

        {/* Comparison Table */}
        {comparisonProductIds.length > 0 && (
          <div className="mt-12 border-t pt-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Product Comparison ({comparisonProductIds.length} selected)
              </h2>
              <div className="space-x-2">
                <Button variant="outline" onClick={clearComparison}>
                  Clear All
                </Button>
                <Button asChild>
                  <Link href="/compare">View Full Comparison</Link>
                </Button>
              </div>
            </div>
            <ProductComparisonTable products={comparisonProductsData} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
