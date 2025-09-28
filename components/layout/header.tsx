'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/lib/cart-context';

export function Header() {
  const { cart } = useCart();

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium">
        This is just a demo project. Love my work?{' '}
        <a
          href="https://nithish.app"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-primary-foreground/80 transition-colors cursor-pointer"
        >
          Let&apos;s connect
        </a>
      </div>

      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <svg width="38" height="16" viewBox="0 0 78 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                <path d="M55.5 0H77.5L58.5 32H36.5L55.5 0Z" fill="#FF7A00"></path>
                <path d="M35.5 0H51.5L32.5 32H16.5L35.5 0Z" fill="#FF9736"></path>
                <path d="M19.5 0H31.5L12.5 32H0.5L19.5 0Z" fill="#FFBC7D"></path>
              </svg>
            </Link>
            <Link href="/">
              <h1 className="text-2xl font-bold text-primary">IronFlex</h1>
            </Link>
          </div>

  
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer">
              Home
            </Link>
            <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer">
              Products
            </Link>
            <Link href="/track-order" className="text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer">
              Track Order
            </Link>
            <Link href="/contact-us" className="text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer">
              Contact Us
            </Link>
          </nav>

          {/* Cart and Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link href="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="relative"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Shopping cart</span>
                {cart.itemCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  >
                    {cart.itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>

        </div>
      </header>
    </>
  );
}