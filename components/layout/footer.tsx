'use client';

import React from 'react';
import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  CreditCard,
  Truck,
  Shield,
  RotateCcw
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black mt-16">
  
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Shop Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <Link href="/">
                <svg width="38" height="16" viewBox="0 0 78 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                  <path d="M55.5 0H77.5L58.5 32H36.5L55.5 0Z" fill="#FF7A00"></path>
                  <path d="M35.5 0H51.5L32.5 32H16.5L35.5 0Z" fill="#FF9736"></path>
                  <path d="M19.5 0H31.5L12.5 32H0.5L19.5 0Z" fill="#FFBC7D"></path>
                </svg>
              </Link>
              <Link href="/">
                <h3 className="text-2xl font-bold text-white">IronFlex</h3>
              </Link>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Premium athletic wear built for performance. Engineered for athletes who demand excellence.
              Train harder, recover faster, achieve greatness.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground cursor-pointer">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground cursor-pointer">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground cursor-pointer">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground cursor-pointer">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">SHOP</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground cursor-pointer">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-muted-foreground cursor-pointer">
                  All Products
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground cursor-pointer">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground cursor-pointer">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground cursor-pointer">
                  Sale
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold  text-white">SUPPORT</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-muted-foreground cursor-pointer">
                  Help Center
                </a>
              </li>
              <li>
                <Link href="/contact-us" className="text-muted-foreground cursor-pointer">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="text-muted-foreground cursor-pointer">
                  Track Order
                </Link>
              </li>
              <li>
                <Link href="/returns-refunds" className="text-muted-foreground cursor-pointer">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground cursor-pointer">
                  Shipping Info
                </a>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground cursor-pointer">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold  text-white">LEGAL</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground cursor-pointer">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-muted-foreground cursor-pointer">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-muted-foreground cursor-pointer">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="text-muted-foreground cursor-pointer">
                  Accessibility
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-muted-foreground cursor-pointer">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm  text-white">Call Us</p>
                <p className="font-medium text-muted-foreground">1-800-IRONFLEX</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm  text-white">Email Us</p>
                <p className="font-medium text-muted-foreground">support@ironflex.fit</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm  text-white">Visit Us</p>
                <p className="font-medium text-muted-foreground">123 Commerce St, Suite 100</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}