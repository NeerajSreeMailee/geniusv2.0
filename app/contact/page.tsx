"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Phone, Mail, MessageCircle, Briefcase, Newspaper, MapPin } from "lucide-react"
import { toast } from "sonner"
import { useContactSubmission } from "@/lib/firebase-hooks"
import Image from "next/image"
import Map from '../../public/Map.png'

export default function ContactPage() {
  // Contact submission hook
  const { submitContactMessage, submitting, error, success, resetState } = useContactSubmission()
  
  // Reset success state after showing for 5 seconds
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        resetState()
      }, 5000)
      
      return () => clearTimeout(timer)
    }
  }, [success, resetState])
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      console.log('Contact Form - Submitting message:', formData)
      
      // Reset any previous state
      resetState()
      
      // Submit contact message to Firebase
      const result = await submitContactMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        subject: formData.subject.trim() || undefined,
        message: formData.message.trim(),
      })
      
      console.log('Contact Form - Message submitted successfully:', result)
      
      // Show success toast
      toast.success("Message sent successfully! We'll get back to you soon.")
      
      // Reset form
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
      
    } catch (error) {
      console.error('Contact Form - Error submitting message:', error)
      
      // Show error toast
      toast.error(error instanceof Error ? error.message : "Failed to send message. Please try again.")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="container mx-auto px-4 mt-[140px]">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Form */}
          <div className="pl-[100px]">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#004AAD] mb-6">Contact Us</h1>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
              <Input 
                id="name" 
                placeholder="Full Name" 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                required 
                className="rounded-full h-11"
                minLength={2}
                maxLength={50}
              />
              <Input 
                id="email" 
                type="email" 
                placeholder="Email Address" 
                value={formData.email} 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                required 
                className="rounded-full h-11"
                pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
              />
              <Input 
                id="phone" 
                type="tel" 
                placeholder="Phone Number (Optional)" 
                value={formData.phone} 
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
                className="rounded-full h-11"
                pattern="[+]?[\d\s\-\(\)]{10,}"
              />
              <Input 
                id="subject" 
                placeholder="Subject (Optional)" 
                value={formData.subject} 
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })} 
                className="rounded-full h-11"
                maxLength={100}
              />
              <div className="relative">
                <Textarea 
                  id="message" 
                  placeholder="Your message (minimum 10 characters)" 
                  rows={6} 
                  value={formData.message} 
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                  required
                  className="rounded-xl"
                  minLength={10}
                  maxLength={1000}
                />
                <div className="text-xs text-gray-500 mt-1 text-right">
                  {formData.message.length}/1000 characters
                </div>
              </div>
              
              {/* Display error message if any */}
              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertDescription className="text-red-700">
                    <strong>Error:</strong> {error}
                  </AlertDescription>
                </Alert>
              )}
              
              {/* Display success message if any */}
              {success && (
                <Alert className="border-green-200 bg-green-50">
                  <AlertDescription className="text-green-700">
                    <strong>Success:</strong> Your message has been sent successfully! We'll get back to you soon.
                  </AlertDescription>
                </Alert>
              )}
              
              <Button 
                type="submit" 
                disabled={submitting} 
                className="bg-[#004AAD] text-white rounded-full px-8"
              >
                {submitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Right: Info */}
          <div className="shadow-lg p-12 mr-12 rounded-xl bg-white">
            <h2 className="text-[#004AAD] font-bold mb-3">Get In Touch</h2>
            <p className="text-sm text-muted-foreground mb-6 max-w-md">
              We're here to help! If you have any questions or need assistance, please reach out to us using the
              contact information below.
            </p>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#004AAD] mt-1" />
                <div>
                  <div className="font-medium">1-800-GENIUS-TECH</div>
                  <div className="text-xs text-muted-foreground">Toll-Free</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#004AAD] mt-1" />
                <div>
                  <div className="font-medium">support@geniustech.com</div>
                  <div className="text-xs text-muted-foreground">Support Email</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="h-4 w-4 text-[#004AAD] mt-1" />
                <div>
                  <div className="font-medium">Chat with us now</div>
                  <div className="text-xs text-muted-foreground">24/7 Live Chat</div>
                </div>
              </div>

              <h3 className="text-[#004AAD] font-semibold mt-4">Business Inquiries</h3>
              <div className="flex items-start gap-3">
                <Briefcase className="h-4 w-4 text-[#004AAD] mt-1" />
                <div>
                  <div className="font-medium">business@geniustech.com</div>
                  <div className="text-xs text-muted-foreground">Business Email</div>
                </div>
              </div>

              <h3 className="text-[#004AAD] font-semibold mt-4">Press & Media</h3>
              <div className="flex items-start gap-3">
                <Newspaper className="h-4 w-4 text-[#004AAD] mt-1" />
                <div>
                  <div className="font-medium">press@geniustech.com</div>
                  <div className="text-xs text-muted-foreground">Press Email</div>
                </div>
              </div>

              <h3 className="text-[#004AAD] font-semibold mt-4">Head Office</h3>
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#004AAD] mt-1" />
                <div className="text-sm text-muted-foreground">
                  123 Innovation Drive
                  <br /> Tech City, CA 91234
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="mt-10 mb-20">
          <h2 className="text-sm font-semibold text-[#004AAD] mb-3">Our Location</h2>
          <div className="w-full h-[420px] rounded-lg overflow-hidden border relative">
            <Image src={Map} alt="Map" fill className="object-cover" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
