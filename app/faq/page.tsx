"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card } from "@/components/ui/card"
import { Search, Mail, Phone, MessageCircle, Sparkles } from "lucide-react"

const faqData = [
  {
    category: "General",
    questions: [
      {
        q: "What is Genius Technology?",
        a: "Genius Technology is a leading e-commerce platform specializing in high-quality tech accessories, gadgets, and smart devices. We aim to provide innovative products and an exceptional shopping experience.",
      },
      {
        q: "How can I contact customer support?",
        a: "You can reach our customer support team via email at support@geniustech.com, by phone at +91 98765 43210, or through our live chat on the website during business hours.",
      },
      {
        q: "Do you have a physical store?",
        a: "Currently, Genius Technology operates exclusively online to offer you the best prices and widest selection. We do not have physical retail stores.",
      },
      {
        q: "How do I stay updated on new products and offers?",
        a: "You can subscribe to our newsletter by entering your email at the bottom of our homepage. Follow us on social media for the latest updates and promotions.",
      },
    ],
  },
  {
    category: "Orders & Payments",
    questions: [
      {
        q: "How do I place an order?",
        a: "Browse our products, add desired items to your cart, proceed to checkout, fill in your shipping details, choose a payment method, and confirm your order.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept major credit/debit cards (Visa, Mastercard, Amex), UPI, Net Banking, popular digital wallets (Paytm, Google Pay), and Cash on Delivery (COD) for eligible orders.",
      },
      {
        q: "Is Cash on Delivery (COD) available?",
        a: "Yes, COD is available for most products and locations. A small COD fee may apply. Please check eligibility during checkout.",
      },
      {
        q: "How can I track my order?",
        a: "Once your order is shipped, you will receive a tracking number via email and SMS. You can track your order directly from your account dashboard or using the link provided in the shipping confirmation.",
      },
      {
        q: "Can I modify or cancel my order after placing it?",
        a: "Order modifications or cancellations are possible only if the order has not yet been shipped. Please contact customer support immediately for assistance.",
      },
    ],
  },
  {
    category: "Shipping & Delivery",
    questions: [
      {
        q: "What are your shipping charges?",
        a: "Shipping charges vary based on order value and delivery speed. Standard delivery is free for orders above ₹499. Please refer to our Shipping Policy page for detailed information.",
      },
      {
        q: "How long does delivery take?",
        a: "Standard delivery typically takes 3-5 business days. Express delivery is 1-2 business days, and Same Day Delivery is available in select metro cities. Times may vary based on location.",
      },
      {
        q: "Do you deliver to my location?",
        a: "We deliver to over 500+ cities across India. You can check if your pincode is serviceable during checkout or refer to our Shipping Policy for a list of major serviceable locations.",
      },
      {
        q: "What if I receive a damaged product?",
        a: "If you receive a damaged product, please contact our customer support within 24 hours of delivery with photos of the damage. We will arrange for a replacement or refund.",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 7-day return policy for most products. Items must be unused, in original packaging, and with all accessories. Please refer to our Returns & Refunds Policy for full details.",
      },
      {
        q: "How do I return an item?",
        a: "You can initiate a return from your account dashboard under 'My Orders'. Select the item, choose a reason, and schedule a pickup. Our team will guide you through the process.",
      },
      {
        q: "How long does it take to get a refund?",
        a: "Once your returned item is received and inspected, refunds are typically processed within 7-10 business days to your original payment method.",
      },
      {
        q: "Are there any non-returnable items?",
        a: "Yes, certain items like earphones (due to hygiene), opened software, or customized products may not be eligible for return. Please check the product description for specifics.",
      },
    ],
  },
  {
    category: "Account & Security",
    questions: [
      {
        q: "How do I create an account?",
        a: "Click on the 'Register' link in the top right corner of the website and follow the prompts to create your account using your email address.",
      },
      {
        q: "Is my personal information secure?",
        a: "Yes, we use industry-standard encryption and security measures to protect your personal and payment information. Please refer to our Privacy Policy for more details.",
      },
      {
        q: "I forgot my password. How do I reset it?",
        a: "On the login page, click 'Forgot Password?' and enter your registered email address. We will send you a link to reset your password.",
      },
    ],
  },
]

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredFaqs = faqData
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchTerm.toLowerCase()) || q.a.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    }))
    .filter((category) => category.questions.length > 0)

  return (
    <div className="min-h-screen bg-background pt-24">
      <Header />

      {/* FAQ Title and Search */}
      <div className="w-full bg-white mt-[150px]">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-2xl md:text-[32px] font-bold text-center mb-6">Frequently Asked Questions</h1>
          <div className="relative max-w-[800px] flex items-center shadow-md rounded-full px-[30px] py-[10px]">
              <Sparkles size={20} color="#004AAD" />
              <Input
                type="text"
                placeholder="Search answers..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-4 pr-12 py-2 bg-white/0 border-none rounded-full focus:ring-0 focus:outline-none"
              />
              <button className="text-[#004AAD]" title="Search">
                <Search size={20} />
              </button>
            </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((category, catIndex) => (
            <section key={catIndex} className="mb-10">
              <h2 className="text-lg font-bold text-[#004AAD] mb-4 text-left">{category.category}</h2>
              <div className="w-full">
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((faq, qIndex) => (
                    <Card key={qIndex} className="mb-2 border border-gray-200">
                      <AccordionItem value={`item-${catIndex}-${qIndex}`}> 
                        <AccordionTrigger className="text-base font-medium text-left px-6 py-4 hover:bg-gray-50">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="px-6 py-4 text-gray-700 text-sm leading-relaxed">{faq.a}</AccordionContent>
                      </AccordionItem>
                    </Card>
                  ))}
                </Accordion>
              </div>
            </section>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No results found for "{searchTerm}".</p>
            <p className="text-gray-500 text-md mt-2">Please try a different search term or browse categories.</p>
            <Button variant="outline" className="mt-6 bg-transparent" onClick={() => setSearchTerm("")}> 
              Clear Search
            </Button>
          </div>
        )}

  {/* No "Still Need Help" section per design */}
      </div>

      <Footer />
    </div>
  )
}
