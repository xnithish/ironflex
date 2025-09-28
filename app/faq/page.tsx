'use client';

import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Header } from '@/components/layout/header';

export default function FAQPage() {
  const [expandedSection, setExpandedSection] = React.useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const faqCategories = [
    {
      title: "Product Information",
      faqs: [
        {
          question: "What materials are used in IronFlex products?",
          answer: "Our products are made with premium moisture-wicking, breathable fabrics designed for athletic performance. We use sustainable materials and recycled components whenever possible to minimize environmental impact while maintaining durability and comfort."
        },
        {
          question: "How do I choose the right size?",
          answer: "Check our size guide on each product page. Our athletic wear is designed for a performance fit - if you're between sizes, we recommend sizing up for comfort. Each product includes detailed measurements to help you find the perfect fit."
        },
        {
          question: "Are your products suitable for all types of workouts?",
          answer: "Yes! Our products are designed to perform across various activities including running, weightlifting, yoga, cross-training, and casual wear. We engineer our gear to provide optimal support, flexibility, and comfort for any fitness routine."
        },
        {
          question: "Do you offer plus sizes?",
          answer: "Currently, we offer sizes from XS to XXL. We're actively working on expanding our size range to be more inclusive. Please check individual product pages for specific size availability."
        }
      ]
    },
    {
      title: "Orders & Shipping",
      faqs: [
        {
          question: "Do you offer international shipping?",
          answer: "Yes, we ship worldwide. Free shipping is available on orders over $100 to most countries. International delivery times vary by location, typically 7-14 business days. Customs fees may apply depending on your country's regulations."
        },
        {
          question: "How long does shipping take?",
          answer: "Domestic orders within the US typically ship within 1-2 business days and arrive within 3-5 business days. International orders take 7-14 business days. Express shipping options are available at checkout for faster delivery."
        },
        {
          question: "Can I track my order?",
          answer: "Absolutely! Once your order ships, you'll receive a tracking number via email. You can also track your order anytime using our Track Order page with your order number and email address."
        },
        {
          question: "Do you ship to PO boxes?",
          answer: "Yes, we ship to PO boxes for domestic orders. For international orders, we recommend using a physical address to ensure smooth delivery through customs."
        }
      ]
    },
    {
      title: "Returns & Exchanges",
      faqs: [
        {
          question: "What is your return policy?",
          answer: "We offer a 30-day hassle-free return policy. Items must be in original condition with tags attached. Return shipping is free for defective items. For other returns, customers are responsible for return shipping costs unless the return is due to our error."
        },
        {
          question: "How do I initiate a return?",
          answer: "To initiate a return, please contact our customer service team with your order number. We'll provide you with a return authorization and shipping instructions. Once we receive your return, we'll process your refund within 5-7 business days."
        },
        {
          question: "Can I exchange an item for a different size?",
          answer: "Yes, we offer exchanges for different sizes of the same item, subject to availability. Please contact us within 30 days of your purchase to arrange an exchange. You'll be responsible for shipping the original item back to us."
        },
        {
          question: "What items cannot be returned?",
          answer: "Items that have been worn, washed, altered, or damaged cannot be returned. Products without original tags and packaging may also not be eligible for return. Final sale items are not eligible for return or exchange."
        }
      ]
    },
    {
      title: "Product Care",
      faqs: [
        {
          question: "How do I care for my IronFlex apparel?",
          answer: "Machine wash cold with similar colors, tumble dry low. Avoid using fabric softeners as they can affect the moisture-wicking properties of our technical fabrics. Do not bleach or dry clean. Iron on low heat if needed."
        },
        {
          question: "Will the colors fade after washing?",
          answer: "Our products are made with high-quality, color-fast dyes designed to resist fading. Following the care instructions will help maintain the vibrancy of your gear for the long term."
        },
        {
          question: "Can I use fabric softener?",
          answer: "We recommend avoiding fabric softeners as they can coat the technical fibers and reduce moisture-wicking performance. Instead, use mild detergents designed for athletic wear."
        },
        {
          question: "How often should I replace my workout clothes?",
          answer: "With proper care, our products typically last 6-12 months with regular use. Replace when you notice significant wear, loss of elasticity, or reduced performance. Our lifetime warranty covers manufacturing defects."
        }
      ]
    },
    {
      title: "Warranty & Support",
      faqs: [
        {
          question: "What does your lifetime warranty cover?",
          answer: "Our lifetime warranty covers manufacturing defects including seam separation, zipper failure, and fabric defects. It does not cover normal wear and tear, damage from improper care, or alterations made after purchase."
        },
        {
          question: "How do I make a warranty claim?",
          answer: "Contact our customer service team with your order number, photos of the defect, and a description of the issue. We'll review your claim and provide instructions for replacement or repair."
        },
        {
          question: "Do you offer product repairs?",
          answer: "Yes, we offer repair services for products outside the warranty period for a reasonable fee. Contact us with details about the needed repair, and we'll provide a cost estimate."
        },
        {
          question: "How can I contact customer support?",
          answer: "You can reach us via email at support@ironflex.fit, phone at 1-800-IRONFLEX, or through our Contact Us page. Our support team is available Monday-Friday 9AM-6PM EST and typically responds within 24-48 hours."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Header Section */}
      <div className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Find answers to common questions about our products, orders, shipping, and more.
              Can&apos;t find what you&apos;re looking for? Contact our support team.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-6 pb-2 border-b">
                {category.title}
              </h2>

              <div className="space-y-4">
                {category.faqs.map((faq, faqIndex) => {
                  const sectionId = `${categoryIndex}-${faqIndex}`;
                  return (
                    <div key={faqIndex} className="border rounded-lg overflow-hidden">
                      <button
                        onClick={() => toggleSection(sectionId)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <h3 className="text-lg font-medium text-foreground">{faq.question}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">
                            {expandedSection === sectionId ? 'Show less' : 'Show more'}
                          </span>
                          {expandedSection === sectionId ? (
                            <ChevronUp className="h-5 w-5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                      </button>
                      {expandedSection === sectionId && (
                        <div className="px-6 pb-6 pt-2">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still Need Help Section */}
        <div className="mt-16 bg-muted/30 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Still Have Questions?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Our customer support team is here to help you with any questions or concerns about our products, orders, or services.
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
      </div>
    </div>
  );
}