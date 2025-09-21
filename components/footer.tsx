"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from "lucide-react"
import { usePathname } from "next/navigation"

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();


  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const closeAllSections = () => {
    setOpenSection(null);
  };

  return (
    <footer className="bg-[#FFCC01] text-white pt-10 pb-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          {/* Left: Logo and Info */}
          <div className="flex-1 min-w-[220px] flex flex-col items-start mb-8 lg:mb-0">
            <div className="flex items-center mb-6">
              <Link href="/" onClick={closeAllSections}>
                <Image src="/logo.png" alt="Genius Technology Logo" width={250} height={100} className="mr-3" />
              </Link>
            </div>
            <p className="text-white text-base mb-8 max-w-xs">Discover the latest arrivals in cutting-edge electronics</p>
            <div className="flex space-x-5 mt-auto">
              <Link href="#" className="hover:opacity-80" aria-label="Facebook" onClick={closeAllSections}><Facebook size={22} /></Link>
              <Link href="#" className="hover:opacity-80" aria-label="Instagram" onClick={closeAllSections}><Instagram size={22} /></Link>
              <Link href="#" className="hover:opacity-80" aria-label="Twitter" onClick={closeAllSections}><Twitter size={22} /></Link>
              <Link href="#" className="hover:opacity-80" aria-label="YouTube" onClick={closeAllSections}><Youtube size={22} /></Link>
              <Link href="#" className="hover:opacity-80" aria-label="LinkedIn" onClick={closeAllSections}><Linkedin size={22} /></Link>
            </div>
          </div>
          {/* Columns */}
          <div className="flex-[2] grid grid-cols-2 md:grid-cols-4 gap-8 w-full">
            <div className="relative">
              <button 
                className="font-bold mb-4 text-white flex items-center justify-between w-full text-left"
                onClick={() => toggleSection('about')}
              >
                ABOUT Genius Technology
              </button>
              <ul className={`space-y-2 text-white/80 overflow-hidden transition-all duration-300 ${openSection === 'about' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 md:max-h-96 md:opacity-100'}`}>
                <li><Link href="/about" className="hover:underline block py-1" onClick={closeAllSections}>Our Story</Link></li>
                <li><Link href="/about" className="hover:underline block py-1" onClick={closeAllSections}>Careers</Link></li>
                <li><Link href="/about" className="hover:underline block py-1" onClick={closeAllSections}>Investors</Link></li>
                <li><Link href="/about" className="hover:underline block py-1" onClick={closeAllSections}>Press</Link></li>
              </ul>
            </div>
            <div className="relative">
              <button 
                className="font-bold mb-4 text-white flex items-center justify-between w-full text-left"
                onClick={() => toggleSection('service')}
              >
                CUSTOMER SERVICE
              </button>
              <ul className={`space-y-2 text-white/80 overflow-hidden transition-all duration-300 ${openSection === 'service' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 md:max-h-96 md:opacity-100'}`}>
                <li><Link href="/contact" className="hover:underline block py-1" onClick={closeAllSections}>Contact Us</Link></li>
                <li><Link href="/faq" className="hover:underline block py-1" onClick={closeAllSections}>FAQ</Link></li>
                <li><Link href="/shipping" className="hover:underline block py-1" onClick={closeAllSections}>Shipping Info</Link></li>
                <li><Link href="/returns" className="hover:underline block py-1" onClick={closeAllSections}>Return/Exchange</Link></li>
              </ul>
            </div>
            <div className="relative">
              <button 
                className="font-bold mb-4 text-white flex items-center justify-between w-full text-left"
                onClick={() => toggleSection('quick')}
              >
                QUICK LINKS
              </button>
              <ul className={`space-y-2 text-white/80 overflow-hidden transition-all duration-300 ${openSection === 'quick' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 md:max-h-96 md:opacity-100'}`}>
                <li><Link href="/privacy" className="hover:underline block py-1" onClick={closeAllSections}>Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:underline block py-1" onClick={closeAllSections}>Terms of Service</Link></li>
                <li><Link href="/returns" className="hover:underline block py-1" onClick={closeAllSections}>Return Policy</Link></li>
                <li><Link href="/shipping" className="hover:underline block py-1" onClick={closeAllSections}>Shipping Info</Link></li>
              </ul>
            </div>
            <div className="relative">
              <button 
                className="font-bold mb-4 text-white flex items-center justify-between w-full text-left"
                onClick={() => toggleSection('categories')}
              >
                CATEGORIES
              </button>
              <ul className={`space-y-2 text-white/80 overflow-hidden transition-all duration-300 ${openSection === 'categories' ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 md:max-h-96 md:opacity-100'}`}>
                <li><Link href="/products/display" className="hover:underline block py-1" onClick={closeAllSections}>Display</Link></li>
                <li><Link href="/products/battery" className="hover:underline block py-1" onClick={closeAllSections}>Battery</Link></li>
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