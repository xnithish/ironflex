'use client';

import React from 'react';
import { Package, Search, CheckCircle, Truck } from 'lucide-react';

interface TrackingInfo {
  orderNumber: string;
  status: string;
  estimatedDelivery: string;
  trackingNumber: string;
  currentLocation: string;
  progress: Array<{
    status: string;
    label: string;
    time: string;
    completed: boolean;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  }>;
  shippingAddress: {
    name: string;
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  orderDetails: {
    items: Array<{
      name: string;
      quantity: number;
      price: number;
    }>;
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
  };
}
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/layout/header';

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = React.useState('');
  const [trackingInfo, setTrackingInfo] = React.useState<TrackingInfo | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleTrackOrder = () => {
    if (!orderNumber.trim()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock tracking data
      setTrackingInfo({
        orderNumber: orderNumber,
        status: 'shipped',
        estimatedDelivery: '2024-01-15',
        trackingNumber: 'TRK123456789',
        currentLocation: 'Distribution Center, Chicago',
        progress: [
          { status: 'ordered', label: 'Order Placed', time: '2024-01-10 10:30 AM', completed: true, icon: Package },
          { status: 'confirmed', label: 'Order Confirmed', time: '2024-01-10 11:00 AM', completed: true, icon: CheckCircle },
          { status: 'processing', label: 'Processing', time: '2024-01-11 09:00 AM', completed: true, icon: Package },
          { status: 'shipped', label: 'Shipped', time: '2024-01-12 02:00 PM', completed: true, icon: Truck },
          { status: 'in_transit', label: 'In Transit', time: '2024-01-13 10:00 AM', completed: false, icon: Truck },
          { status: 'delivered', label: 'Delivered', time: 'Estimated Jan 15', completed: false, icon: CheckCircle }
        ],
        shippingAddress: {
          name: 'John Doe',
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zip: '10001'
        },
        orderDetails: {
          items: [
            { name: 'IronFlex Performance Tee', quantity: 2, price: 49.99 },
            { name: 'Elite Training Shorts', quantity: 1, price: 69.99 },
            { name: 'Compression Leggings', quantity: 1, price: 89.99 }
          ],
          subtotal: 259.96,
          shipping: 0,
          tax: 20.80,
          total: 280.76
        }
      });
      setIsLoading(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
      case 'completed':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'shipped':
      case 'in_transit':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'processing':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'cancelled':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (completed: boolean, IconComponent: React.ComponentType<React.SVGProps<SVGSVGElement>>) => {
    if (completed) {
      return <CheckCircle className="h-6 w-6 text-green-500" />;
    }
    return <IconComponent className="h-6 w-6 text-gray-400" />;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-4">
                Track Your Order
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Enter your order number to get real-time updates on your shipment status and delivery progress.
              </p>
            </div>

            {/* Search Section */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <Input
                      type="text"
                      placeholder="Enter your order number (e.g., #IF-2024-001)"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      className="text-lg"
                      onKeyPress={(e) => e.key === 'Enter' && handleTrackOrder()}
                    />
                  </div>
                  <Button
                    onClick={handleTrackOrder}
                    disabled={!orderNumber.trim() || isLoading}
                    className="px-8 py-3 text-lg"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Tracking...
                      </div>
                    ) : (
                      <>
                        <Search className="h-5 w-5 mr-2" />
                        Track Order
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Results */}
            {trackingInfo && (
              <div className="space-y-8">
                {/* Status Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-6 w-6" />
                      Order #{trackingInfo.orderNumber}
                      <span className={`ml-auto px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(trackingInfo.status)}`}>
                        {trackingInfo.status.charAt(0).toUpperCase() + trackingInfo.status.slice(1)}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Tracking Number</p>
                        <p className="text-lg font-semibold">{trackingInfo.trackingNumber}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Estimated Delivery</p>
                        <p className="text-lg font-semibold">{trackingInfo.estimatedDelivery}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">Current Location</p>
                        <p className="text-lg font-semibold">{trackingInfo.currentLocation}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Progress Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Progress</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {trackingInfo.progress.map((step, index: number) => {
                        const IconComponent = step.icon;
                        return (
                          <div key={index} className="flex items-start gap-4">
                            <div className="flex-shrink-0 mt-1">
                              {getStatusIcon(step.completed, IconComponent)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <h3 className={`font-medium ${step.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                                  {step.label}
                                </h3>
                                <span className="text-sm text-muted-foreground">
                                  {step.time}
                                </span>
                              </div>
                              {index < trackingInfo.progress.length - 1 && (
                                <div className={`ml-2 mt-2 w-0.5 h-8 ${step.completed ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Order Details */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {trackingInfo.orderDetails.items.map((item, index: number) => (
                        <div key={index} className="flex justify-between items-center py-3 border-b last:border-b-0">
                          <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                          </div>
                          <p className="font-semibold">${item.price.toFixed(2)}</p>
                        </div>
                      ))}

                      <div className="space-y-2 pt-4">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>${trackingInfo.orderDetails.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>{trackingInfo.orderDetails.shipping === 0 ? 'FREE' : `$${trackingInfo.orderDetails.shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tax</span>
                          <span>${trackingInfo.orderDetails.tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t pt-2">
                          <span>Total</span>
                          <span>${trackingInfo.orderDetails.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Help Section */}
            {!trackingInfo && (
              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-2">Contact Support</h3>
                      <p className="text-muted-foreground mb-4">
                        Can&apos;t find your order? Our support team is here to help.
                      </p>
                      <a href="/contact-us">
                        <Button variant="outline">Contact Us</Button>
                      </a>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">FAQ</h3>
                      <p className="text-muted-foreground mb-4">
                        Find answers to common questions about tracking and delivery.
                      </p>
                      <a href="/faq">
                        <Button variant="outline">View FAQ</Button>
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}