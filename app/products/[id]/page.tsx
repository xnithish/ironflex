'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  Share2,
  ShoppingCart,
  Minus,
  Plus,
  Check,
  Truck,
  Shield,
  RotateCcw,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { ProductCard } from '@/components/product/product-card';
import { getProductById, getRelatedProducts } from '@/lib/data/products';
import { useCart } from '@/lib/cart-context';
import { notFound } from 'next/navigation';

interface ProductDetailPageProps {
  params: { id: string };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  // Find the specific product
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>(product.availableColors?.[0] || 'Black');
  const [selectedSize, setSelectedSize] = useState<string>(product.availableSizes?.[1] || 'M');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    description: true,
    features: true,
    faq: true,
    'product-faq-0': false,
    'product-faq-1': false,
    'product-faq-2': false,
    'product-faq-3': false,
    'product-faq-4': false
  });
  const { addToCart } = useCart();

  // Get available sizes for selected color
  const getAvailableSizes = () => {
    if (!product.variants) return product.availableSizes || [];
    const sizesForColor = product.variants
      .filter(v => v.color === selectedColor && v.stock > 0)
      .map(v => v.size);
    return [...new Set(sizesForColor)];
  };

  // Get available colors for selected size
  const getAvailableColors = () => {
    if (!product.variants) return product.availableColors || [];
    const colorsForSize = product.variants
      .filter(v => v.size === selectedSize && v.stock > 0)
      .map(v => v.color);
    return [...new Set(colorsForSize)];
  };

  // Get current variant
  const getCurrentVariant = () => {
    if (!product.variants) return null;
    return product.variants.find(v => v.color === selectedColor && v.size === selectedSize);
  };

  // Check if current combination is available
  const isCurrentVariantAvailable = () => {
    if (!product.variants) return true;
    const variant = getCurrentVariant();
    return variant && variant.stock > 0;
  };

  // Get current price
  const getCurrentPrice = () => {
    const variant = getCurrentVariant();
    return {
      price: variant?.price || product.price,
      originalPrice: variant?.originalPrice || product.originalPrice,
      stock: variant?.stock || product.stock
    };
  };

  const currentPricing = getCurrentPrice();

  // Update selections when color or size changes
  useEffect(() => {
    if (!product.variants) return;

    // Get available sizes for selected color
    const availableSizes = product.variants
      .filter(v => v.color === selectedColor && v.stock > 0)
      .map(v => v.size);

    // Get available colors for selected size
    const availableColors = product.variants
      .filter(v => v.size === selectedSize && v.stock > 0)
      .map(v => v.color);

    // If selected color doesn't have available sizes, select first available color
    if (availableSizes.length === 0) {
      const firstAvailableColor = product.availableColors?.find(color =>
        product.variants?.some(v => v.color === color && v.stock > 0)
      );
      if (firstAvailableColor) {
        setSelectedColor(firstAvailableColor);
      }
    }

    // If selected size doesn't have available colors, select first available size
    if (availableColors.length === 0) {
      const firstAvailableSize = product.availableSizes?.find(size =>
        product.variants?.some(v => v.size === size && v.stock > 0)
      );
      if (firstAvailableSize) {
        setSelectedSize(firstAvailableSize);
      }
    }
  }, [selectedColor, selectedSize, product]);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= currentPricing.stock) {
      setQuantity(newQuantity);
    }
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground cursor-pointer">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-foreground cursor-pointer">Products</Link>
          <span>/</span>
          <Link href={`/products?category=${product.category}`} className="hover:text-foreground cursor-pointer">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground truncate max-w-xs">{product.name}</span>
        </nav>
      </div>

      {/* Product Details */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={product.images[selectedImageIndex].replace('.png', '.jpg')}
                alt={product.name}
                fill
                className="object-cover"
              />

              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black text-white hover:text-white shadow-md"
                    onClick={() => setSelectedImageIndex((prev) =>
                      prev === 0 ? product.images.length - 1 : prev - 1
                    )}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/80 hover:bg-black text-white hover:text-white shadow-md"
                    onClick={() => setSelectedImageIndex((prev) =>
                      prev === product.images.length - 1 ? 0 : prev + 1
                    )}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                {discountPercentage > 0 && (
                  <Badge variant="destructive" className="text-sm px-3 py-1">
                    -{discountPercentage}%
                  </Badge>
                )}
                {!product.inStock && (
                  <Badge variant="secondary" className="text-sm px-3 py-1">
                    Out of Stock
                  </Badge>
                )}
              </div>
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                      selectedImageIndex === index
                        ? 'border-primary scale-105'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <Image
                      src={image.replace('.png', '.jpg')}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-5">
            {/* Rating */}
            <div className="flex items-center space-x-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Product Name */}
            <h1 className="text-3xl font-bold text-foreground leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline space-x-3">
              <span className="text-2xl font-bold text-foreground">
                ${currentPricing.price.toFixed(2)}
              </span>
              {currentPricing.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ${currentPricing.originalPrice.toFixed(2)}
                  </span>
                  <Badge variant="destructive" className="text-xs">
                    Save {Math.round(((currentPricing.originalPrice - currentPricing.price) / currentPricing.originalPrice) * 100)}%
                  </Badge>
                </>
              )}
            </div>

            {/* Benefits */}
            <div className="space-y-2">
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Ut enim ad minim veniam, quis nostrud exercitation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">Duis aute irure dolor in reprehenderit</span>
                </li>
              </ul>
            </div>

            {/* Color Selector */}
            {product.availableColors && product.availableColors.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-foreground">Color: {selectedColor}</h3>
                <div className="flex space-x-2">
                  {product.availableColors.map((color) => {
                    const isAvailable = getAvailableColors().includes(color);
                    return (
                      <button
                        key={color}
                        className={`px-3 py-1.5 text-sm border rounded-md transition-colors cursor-pointer ${
                          selectedColor === color
                            ? 'border-primary bg-primary text-primary-foreground'
                            : isAvailable
                            ? 'border-border hover:border-primary'
                            : 'border-muted text-muted-foreground cursor-not-allowed'
                        }`}
                        onClick={() => isAvailable && setSelectedColor(color)}
                        disabled={!isAvailable}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.availableSizes && product.availableSizes.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-foreground">Size: {selectedSize}</h3>
                <div className="flex space-x-2">
                  {product.availableSizes.map((size) => {
                    const isAvailable = getAvailableSizes().includes(size);
                    return (
                      <button
                        key={size}
                        className={`px-3 py-1.5 text-sm border rounded-md transition-colors cursor-pointer ${
                          selectedSize === size
                            ? 'border-primary bg-primary text-primary-foreground'
                            : isAvailable
                            ? 'border-border hover:border-primary'
                            : 'border-muted text-muted-foreground cursor-not-allowed'
                        }`}
                        onClick={() => isAvailable && setSelectedSize(size)}
                        disabled={!isAvailable}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-foreground">Quantity</h3>
              <div className="flex items-center space-x-6">
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 rounded-r-none border-r"
                    onClick={() => handleQuantityChange(quantity - 1)}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-16 text-center text-lg font-medium">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 rounded-l-none border-l"
                    onClick={() => handleQuantityChange(quantity + 1)}
                    disabled={quantity >= currentPricing.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4 pt-4">
              <Button
                className="w-full py-4 text-lg font-semibold"
                size="lg"
                onClick={handleAddToCart}
                disabled={!product.inStock || !isCurrentVariantAvailable()}
              >
                <ShoppingCart className="h-5 w-5 mr-3" />
                {!isCurrentVariantAvailable() ? 'Out of Stock' : 'Add to Cart'}
              </Button>

              {/* Stock Status */}
              <div className="flex items-center justify-center space-x-2 pt-2">
                <div className={`w-3 h-3 rounded-full ${
                  isCurrentVariantAvailable() ? 'bg-green-500' : 'bg-red-500'
                }`} />
                <span className="text-sm font-medium">
                  {isCurrentVariantAvailable()
                    ? `${currentPricing.stock} in stock - Ready to ship`
                    : 'Selected variant out of stock'
                  }
                </span>
              </div>

              {!isCurrentVariantAvailable() && (
                <p className="text-sm text-muted-foreground text-center">
                  This combination is currently out of stock. Please select a different color or size.
                </p>
              )}
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <Truck className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm font-medium">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On orders over $50</p>
              </div>
              <div className="text-center">
                <Shield className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm font-medium">2 Year Warranty</p>
                <p className="text-xs text-muted-foreground">Quality guaranteed</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                <p className="text-sm font-medium">30 Day Returns</p>
                <p className="text-xs text-muted-foreground">Easy returns</p>
              </div>
            </div>

            {/* Description */}
            <div className="pt-4 border-t">
              <button
                className="flex items-center justify-between w-full text-left hover:bg-muted/50 transition-colors rounded-md p-2 -m-2 cursor-pointer"
                onClick={() => toggleSection('description')}
              >
                <h3 className="text-sm font-medium text-foreground">Description</h3>
                {expandedSections.description ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              {expandedSections.description && (
                <div className="mt-3 space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}
            </div>

            {/* Features */}
            <div className="pt-4 border-t">
              <button
                className="flex items-center justify-between w-full text-left hover:bg-muted/50 transition-colors rounded-md p-2 -m-2 cursor-pointer"
                onClick={() => toggleSection('features')}
              >
                <h3 className="text-sm font-medium text-foreground">Key Features</h3>
                {expandedSections.features ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              {expandedSections.features && (
                <div className="mt-3 space-y-3">
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* FAQ */}
            <div className="pt-4 border-t">
              <button
                className="flex items-center justify-between w-full text-left hover:bg-muted/50 transition-colors rounded-md p-2 -m-2 cursor-pointer"
                onClick={() => toggleSection('faq')}
              >
                <h3 className="text-sm font-medium text-foreground">Frequently Asked Questions</h3>
                {expandedSections.faq ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              {expandedSections.faq && (
                <div className="mt-3 space-y-3">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-foreground">What materials is this product made from?</h4>
                    <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-foreground">How do I care for this product?</h4>
                    <p className="text-sm text-muted-foreground">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-foreground">What is your return policy?</h4>
                    <p className="text-sm text-muted-foreground">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-foreground">How long does shipping take?</h4>
                    <p className="text-sm text-muted-foreground">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mt-16 pt-16 border-t">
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
            <div className="bg-muted/30 rounded-lg p-6 border-2 border-muted">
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

        {/* Reviews Section */}
        <div className="mt-16 pt-16 border-t">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Customer Reviews
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what our customers are saying about their IronFlex experience.
            </p>
          </div>

          <div className="space-y-6">
            <div className="border border-muted rounded-lg p-6 bg-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">2 days ago</span>
              </div>
              <h4 className="font-semibold mb-2">Sarah Johnson</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Absolutely love my IronFlex gear! The material is incredibly comfortable and the fit is perfect.
                I&apos;ve been wearing it for my workouts for the past month and it still looks brand new.
                Highly recommend to anyone serious about their fitness journey.
              </p>
            </div>

            <div className="border border-muted rounded-lg p-6 bg-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">1 week ago</span>
              </div>
              <h4 className="font-semibold mb-2">Mike Chen</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Best workout gear I&apos;ve ever owned! The moisture-wicking technology really works -
                I stay dry even during intense cardio sessions. The lifetime warranty shows they
                stand behind their products. Worth every penny!
              </p>
            </div>

            <div className="border border-muted rounded-lg p-6 bg-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">2 weeks ago</span>
              </div>
              <h4 className="font-semibold mb-2">Emily Rodriguez</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                As a personal trainer, I&apos;m very particular about my workout clothes. IronFlex
                exceeds all expectations. The quality is outstanding and the attention to detail
                is evident in every stitch. My clients are all converting to IronFlex!
              </p>
            </div>

            <div className="border border-muted rounded-lg p-6 bg-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <Star className="h-4 w-4 text-yellow-400" />
                </div>
                <span className="text-sm text-muted-foreground">3 weeks ago</span>
              </div>
              <h4 className="font-semibold mb-2">David Thompson</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Great quality gear that holds up well to daily use. The only reason I&apos;m giving
                4 stars instead of 5 is that I wish they had more color options. But the
                performance and comfort are top-notch.
              </p>
            </div>

            <div className="border border-muted rounded-lg p-6 bg-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">1 month ago</span>
              </div>
              <h4 className="font-semibold mb-2">Jessica Martinez</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                IronFlex has completely changed my workout experience! The quality is amazing and
                the customer service is exceptional. I&apos;ve recommended it to all my gym friends.
                Definitely worth the investment for serious athletes.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-16 border-t">
            <h2 className="text-2xl font-bold text-foreground mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <div className="mt-16 pt-16 border-t">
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
                  onClick={() => toggleSection(`product-faq-${index}`)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer"
                >
                  <h3 className="text-lg font-medium text-foreground">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform duration-200 ${
                      expandedSections[`product-faq-${index}` as keyof typeof expandedSections] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedSections[`product-faq-${index}` as keyof typeof expandedSections] && (
                  <div className="px-6 pb-6 pt-2">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}