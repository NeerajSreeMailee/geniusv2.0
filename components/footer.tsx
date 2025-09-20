
import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[#FFCC01] text-white pt-10 pb-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          {/* Left: Logo and Info */}
          <div className="flex-1 min-w-[220px] flex flex-col items-start mb-8 lg:mb-0">
            <div className="flex items-center mb-6">
              <Image src="/logo.png" alt="Genius Technology Logo" width={250} height={100} className="mr-3" />
            </div>
            <p className="text-white text-base mb-8 max-w-xs">Discover the latest arrivals in cutting-edge electronics</p>
            <div className="flex space-x-5 mt-auto">
              <a href="#" className="hover:opacity-80" aria-label="Facebook"><Facebook size={22} /></a>
              <a href="#" className="hover:opacity-80" aria-label="Instagram"><Instagram size={22} /></a>
              <a href="#" className="hover:opacity-80" aria-label="Twitter"><Twitter size={22} /></a>
              <a href="#" className="hover:opacity-80" aria-label="YouTube"><Youtube size={22} /></a>
              <a href="#" className="hover:opacity-80" aria-label="LinkedIn"><Linkedin size={22} /></a>
            </div>
          </div>
          {/* Columns */}
          <div className="flex-[2] grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
            <div>
              <h3 className="font-bold mb-4 text-white">ABOUT Genius Technology</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="/about" className="hover:underline">Our Story</a></li>
                <li><a href="/about" className="hover:underline">Careers</a></li>
                <li><a href="/about" className="hover:underline">Investors</a></li>
                <li><a href="/about" className="hover:underline">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">CUSTOMER SERVICE</h3>
              <ul className="space-y-2 text-white/80">
                <li><Link href="/contact" className="hover:underline">Contact Us</Link></li>
                <li><a href="/faq" className="hover:underline">FAQ</a></li>
                <li><a href="/shipping" className="hover:underline">Shipping Info</a></li>
                <li><a href="/returns" className="hover:underline">Return/Exchange</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">QUICK LINKS</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:underline">Terms of Service</a></li>
                <li><a href="/returns" className="hover:underline">Return Policy</a></li>
                <li><a href="/shipping" className="hover:underline">Shipping Info</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">CATEGORIES</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:underline">Audio Accessories</a></li>
                <li><a href="#" className="hover:underline">Charging Solutions</a></li>
                <li><a href="#" className="hover:underline">Mobile Accessories</a></li>
                <li><a href="#" className="hover:underline">Smart Devices</a></li>
              </ul>
            </div>
          </div>
        </div>
        {/* Copyright */}
        <div className="text-center text-white/90 text-base font-medium mt-12 mb-2">
          © {currentYear} genius technology, All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
