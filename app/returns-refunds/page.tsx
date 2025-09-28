'use client';

import React from 'react';
import { Check, RotateCcw, Package, Clock, Truck, CreditCard } from 'lucide-react';
import { Header } from '@/components/layout/header';

export default function ReturnsRefundsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Header Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Returns & Refunds
            </h1>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Our hassle-free 30-day return policy ensures you can shop with confidence.
              If you&apos;re not completely satisfied, we&apos;ll make it right.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-12">

          {/* Return Policy Overview */}
          <section className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground">Our Return Policy</h2>
            <div className="bg-muted/30 rounded-lg p-6 border-l-4 border-primary">
              <p className="text-lg text-muted-foreground leading-relaxed">
                We offer a <strong className="text-foreground">30-day hassle-free return policy</strong> from the date of delivery.
                Items must be in original condition with tags attached. We want you to be completely satisfied with your purchase.
              </p>
            </div>
          </section>

          {/* Return Eligibility */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center">
              <Check className="h-6 w-6 mr-3 text-green-500" />
              Return Eligibility
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">✓ Eligible for Return</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Items within 30 days of delivery</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Products with original tags attached</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Unused and unworn items</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Original packaging included</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>Defective or damaged items</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">✗ Not Eligible for Return</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <span className="text-red-500 font-bold mt-0.5">✕</span>
                    <span>Items after 30 days</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-red-500 font-bold mt-0.5">✕</span>
                    <span>Used or worn items</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-red-500 font-bold mt-0.5">✕</span>
                    <span>Items without tags</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-red-500 font-bold mt-0.5">✕</span>
                    <span>Final sale items</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-red-500 font-bold mt-0.5">✕</span>
                    <span>Personalized items</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Return Process */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center">
              <RotateCcw className="h-6 w-6 mr-3 text-blue-500" />
              How to Return an Item
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 border rounded-lg">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Contact Us</h3>
                  <p className="text-muted-foreground">
                    Email us at support@ironflex.fit or use our Contact Us page with your order number and reason for return.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 border rounded-lg">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Receive Return Authorization</h3>
                  <p className="text-muted-foreground">
                    We&apos;ll send you a return authorization number and shipping instructions within 24-48 hours.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 border rounded-lg">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Package and Ship</h3>
                  <p className="text-muted-foreground">
                    Pack the item securely with all original tags and packaging. Ship it back to us using the provided return label.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-4 border rounded-lg">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Receive Refund</h3>
                  <p className="text-muted-foreground">
                    Once we receive and inspect your return, we&apos;ll process your refund within 5-7 business days.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Refund Information */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center">
              <CreditCard className="h-6 w-6 mr-3 text-green-500" />
              Refund Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Refund Method</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Original payment method</li>
                  <li>• Store credit (available immediately)</li>
                  <li>• Gift cards (if applicable)</li>
                </ul>
              </div>
              <div className="bg-card border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Processing Time</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 5-7 business days after receipt</li>
                  <li>• Credit cards: 3-5 additional days</li>
                  <li>• Store credit: Immediate</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Exchange Policy */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center">
              <Package className="h-6 w-6 mr-3 text-purple-500" />
              Exchanges
            </h2>
            <div className="bg-muted/30 rounded-lg p-6">
              <p className="text-muted-foreground mb-4">
                We offer exchanges for different sizes or colors of the same item, subject to availability.
                Exchanges must be requested within 30 days of delivery.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Exchange Process</h4>
                  <ul className="space-y-1 text-muted-foreground text-sm">
                    <li>• Contact us with your order number</li>
                    <li>• Specify desired size/color</li>
                    <li>• Pay return shipping (unless defective)</li>
                    <li>• Receive new item after inspection</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Important Notes</h4>
                  <ul className="space-y-1 text-muted-foreground text-sm">
                    <li>• Subject to availability</li>
                    <li>• Same item only</li>
                    <li>• Must be in original condition</li>
                    <li>• Price differences apply</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Shipping Information */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center">
              <Truck className="h-6 w-6 mr-3 text-orange-500" />
              Return Shipping
            </h2>
            <div className="bg-muted/30 rounded-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Free Return Shipping</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Defective items</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Items shipped in error</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>Wrong items received</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Customer Pays Return Shipping</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <span className="text-muted-foreground">•</span>
                      <span>Size exchanges</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-muted-foreground">•</span>
                      <span>Color exchanges</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-muted-foreground">•</span>
                      <span>Change of mind</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact for Returns */}
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center">
              <Clock className="h-6 w-6 mr-3 text-indigo-500" />
              Need Help?
            </h2>
            <div className="bg-primary/5 rounded-lg p-8 text-center">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Have Questions About Your Return?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Our customer support team is here to help you with any questions about returns, exchanges, or refunds.
                Contact us and we&apos;ll assist you every step of the way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact-us"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                >
                  Contact Support
                </a>
                <a
                  href="mailto:support@ironflex.fit"
                  className="inline-flex items-center justify-center px-6 py-3 border border-border rounded-md font-medium hover:bg-muted transition-colors"
                >
                  Email Us
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}