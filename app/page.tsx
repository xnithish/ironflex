'use client';

import React from 'react';
import { Sparkles, TrendingUp, Truck,
  Shield, CreditCard, RotateCcw, Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/product/product-card';
import { Header } from '@/components/layout/header';
import { getFeaturedProducts, getNewArrivals } from '@/lib/data/products';
import Link from 'next/link';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(8);
  const newArrivals = getNewArrivals(8);

  const [expandedSection, setExpandedSection] = React.useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative h-140 flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png"
            alt="Hero background"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/40"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="bg-orange-500/10 text-orange-300 border-orange-500/20">
                  Premium Athletic Wear
                </Badge>
                
                <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                  <span className="text-4xl block">ENGINEERED FOR</span>
                  <span className="block mt-2">EXCELLENCE</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-lg">
                  Performance-driven athletic apparel designed for athletes who demand the best.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-10 py-4 rounded-full font-semibold shadow-lg hover:shadow-orange-500/25 transition-all duration-300">
                    Shop Now
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="bg-black text-white hover:bg-black hover:text-gray-200 text-lg px-10 py-4 rounded-full font-semibold">
                  View Collection
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-[#1a1a1a] border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center space-x-3">
              <CreditCard className="h-8 w-8  text-gray-300" />
              <div>
                <p className="font-medium text-white">Secure Payment</p>
                <p className="text-sm text-gray-300">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Truck className="h-8 w-8  text-gray-300" />
              <div>
                <p className="font-medium text-white">Free Shipping</p>
                <p className="text-sm text-gray-300">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8  text-gray-300" />
              <div>
                <p className="font-medium text-white">Quality Guarantee</p>
                <p className="text-sm text-gray-300">100% satisfaction guaranteed</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <RotateCcw className="h-8 w-8  text-gray-300" />
              <div>
                <p className="font-medium text-white">Easy Returns</p>
                <p className="text-sm text-gray-300">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Shop Best sellers
              </h2>
              <p className="text-muted-foreground">
                Athlete-approved gear that delivers results
              </p>
            </div>
            <Badge variant="outline" className="hidden sm:flex items-center gap-1">
              <Sparkles className="h-4 w-4" />
              PROVEN PERFORMANCE
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose IronFlex
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how IronFlex compares to other brands in quality, performance, and value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* IronFlex Column */}
            <div className="bg-primary/5 rounded-lg p-6 border-2 border-primary">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Check className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-primary">IronFlex Advantage</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Premium Materials</h4>
                    <p className="text-sm text-muted-foreground">Moisture-wicking, breathable fabrics that keep you comfortable during intense workouts</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Athlete-Tested</h4>
                    <p className="text-sm text-muted-foreground">Designed and tested by professional athletes for real-world performance</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Lifetime Warranty</h4>
                    <p className="text-sm text-muted-foreground">We stand behind our quality with comprehensive lifetime coverage</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Eco-Friendly</h4>
                    <p className="text-sm text-muted-foreground">Sustainable manufacturing processes and recycled materials</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">Free Returns</h4>
                    <p className="text-sm text-muted-foreground">30-day hassle-free returns, no questions asked</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Other Brands Column */}
            <div className="bg-muted/50 rounded-lg p-6 border-2 border-muted">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-muted-foreground">✕</span>
                </div>
                <h3 className="text-xl font-bold text-muted-foreground">Other Brands</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Low-Quality Materials</h4>
                    <p className="text-sm text-muted-foreground">Cheap synthetic fabrics that cause discomfort and wear out quickly</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Mass-Produced</h4>
                    <p className="text-sm text-muted-foreground">Generic designs not tested for actual athletic performance</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Limited Warranty</h4>
                    <p className="text-sm text-muted-foreground">Short-term coverage with many exclusions and fine print</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Environmentally Harmful</h4>
                    <p className="text-sm text-muted-foreground">Non-sustainable practices and cheap materials</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Restocking Fees</h4>
                    <p className="text-sm text-muted-foreground">Complicated return processes with hidden fees</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                NEW ARRIVALS
              </h2>
              <p className="text-muted-foreground">
                Latest drops for serious athletes
              </p>
            </div>
            <Badge variant="outline" className="hidden sm:flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              FRESH GEAR
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about our products and services.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: "What materials are used in IronFlex products?",
                answer: "Our products are made with premium moisture-wicking, breathable fabrics designed for athletic performance. We use sustainable materials and recycled components whenever possible."
              },
              {
                question: "How do I care for my IronFlex apparel?",
                answer: "Machine wash cold with similar colors, tumble dry low. Avoid using fabric softeners as they can affect the moisture-wicking properties of our technical fabrics."
              },
              {
                question: "What is your return policy?",
                answer: "We offer a 30-day hassle-free return policy. Items must be in original condition with tags attached. Return shipping is free for defective items."
              },
              {
                question: "Do you offer international shipping?",
                answer: "Yes, we ship worldwide. Free shipping is available on orders over $100 to most countries. International delivery times vary by location."
              },
              {
                question: "How do I choose the right size?",
                answer: "Check our size guide on each product page. Our athletic wear is designed for a performance fit - if you're between sizes, we recommend sizing up for comfort."
              }
            ].map((faq, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleSection(`faq-${index}`)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <h3 className="text-lg font-medium text-foreground">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${
                      expandedSection === `faq-${index}` ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedSection === `faq-${index}` && (
                  <div className="px-6 pb-6 pt-2">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      </div>
  );
}