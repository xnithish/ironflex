import { Product, ProductCategory } from '@/types';

const categories: ProductCategory[] = [
  "Men's Wear",
  "Women's Wear",
  "Accessories",
  "Collections"
];

// Gym-specific products using mock images
const gymProducts = [
  {
    id: 'product-1',
    name: 'Performance Stringer Tank',
    description: 'Premium muscle-fit stringer tank with moisture-wicking fabric. Perfect for showing off your gains during intense workouts.',
    price: 29.99,
    originalPrice: 39.99,
    image: '/mockimages/mock1.png',
    images: [
      '/mockimages/mock1.png',
      '/mockimages/mock2.png',
      '/mockimages/mock3.png'
    ],
    category: "Men's Wear" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.8,
    reviewCount: 1234,
    inStock: true,
    stock: 45,
    tags: ['featured', 'popular'],
    features: ['Moisture-wicking fabric', 'Muscle-fit design', 'Breathable mesh', 'Quick-dry technology'],
    availableColors: ['Black', 'White', 'Navy', 'Gray', 'Red'],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { id: 'var-1-1', color: 'Black', size: 'S', price: 29.99, originalPrice: 39.99, stock: 8 },
      { id: 'var-1-2', color: 'Black', size: 'M', price: 29.99, originalPrice: 39.99, stock: 12 },
      { id: 'var-1-3', color: 'Black', size: 'L', price: 29.99, originalPrice: 39.99, stock: 6 },
      { id: 'var-1-4', color: 'White', size: 'S', price: 29.99, originalPrice: 39.99, stock: 5 },
      { id: 'var-1-5', color: 'White', size: 'M', price: 29.99, originalPrice: 39.99, stock: 8 },
      { id: 'var-1-6', color: 'Navy', size: 'M', price: 29.99, originalPrice: 39.99, stock: 4 },
      { id: 'var-1-7', color: 'Gray', size: 'L', price: 29.99, originalPrice: 39.99, stock: 2 }
    ],
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'product-2',
    name: 'High-Waisted Leggings',
    description: 'Squat-proof high-waisted leggings with tummy control. 4-way stretch fabric for maximum comfort during any exercise.',
    price: 49.99,
    originalPrice: undefined,
    image: '/mockimages/mock2.png',
    images: [
      '/mockimages/mock2.png',
      '/mockimages/mock4.png'
    ],
    category: "Women's Wear" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.9,
    reviewCount: 892,
    inStock: true,
    stock: 23,
    tags: ['new', 'popular'],
    features: ['Squat-proof guarantee', 'High-waisted design', '4-way stretch', 'Breathable fabric'],
    availableColors: ['Black', 'Navy', 'Gray', 'Burgundy', 'Olive'],
    availableSizes: ['XS', 'S', 'M', 'L', 'XL'],
    variants: [
      { id: 'var-2-1', color: 'Black', size: 'S', price: 49.99, stock: 5 },
      { id: 'var-2-2', color: 'Black', size: 'M', price: 49.99, stock: 8 },
      { id: 'var-2-3', color: 'Black', size: 'L', price: 49.99, stock: 4 },
      { id: 'var-2-4', color: 'Navy', size: 'S', price: 49.99, stock: 3 },
      { id: 'var-2-5', color: 'Navy', size: 'M', price: 49.99, stock: 2 },
      { id: 'var-2-6', color: 'Burgundy', size: 'M', price: 49.99, stock: 1 }
    ],
    createdAt: new Date('2024-02-01')
  },
  {
    id: 'product-3',
    name: 'Training Hoodie',
    description: 'Heavyweight training hoodie with fleece lining. Keeps you warm during warm-ups and cool-downs.',
    price: 59.99,
    originalPrice: 79.99,
    image: '/mockimages/mock3.png',
    images: [
      '/mockimages/mock3.png',
      '/mockimages/mock1.png'
    ],
    category: "Men's Wear" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.7,
    reviewCount: 567,
    inStock: true,
    stock: 12,
    tags: ['featured', 'sale'],
    features: ['Heavyweight fabric', 'Fleece lining', 'Adjustable hood', 'Kangaroo pocket'],
    availableColors: ['Black', 'Gray', 'Navy', 'Red', 'Olive'],
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { id: 'var-3-1', color: 'Black', size: 'M', price: 59.99, originalPrice: 79.99, stock: 3 },
      { id: 'var-3-2', color: 'Black', size: 'L', price: 59.99, originalPrice: 79.99, stock: 4 },
      { id: 'var-3-3', color: 'Gray', size: 'M', price: 59.99, originalPrice: 79.99, stock: 2 },
      { id: 'var-3-4', color: 'Navy', size: 'L', price: 59.99, originalPrice: 79.99, stock: 2 },
      { id: 'var-3-5', color: 'Red', size: 'M', price: 59.99, originalPrice: 79.99, stock: 1 }
    ],
    createdAt: new Date('2024-01-20')
  },
  {
    id: 'product-4',
    name: 'Sports Bra',
    description: 'High-impact sports bra with removable padding. Provides maximum support during intense workouts.',
    price: 34.99,
    originalPrice: undefined,
    image: '/mockimages/mock4.png',
    images: [
      '/mockimages/mock4.png',
      '/mockimages/mock2.png'
    ],
    category: "Women's Wear" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.8,
    reviewCount: 2341,
    inStock: false,
    stock: 0,
    tags: ['popular'],
    features: ['High-impact support', 'Removable padding', 'Moisture-wicking', 'Breathable mesh'],
    createdAt: new Date('2024-01-10')
  },
  {
    id: 'product-5',
    name: 'Gym Shaker Bottle',
    description: 'Leak-proof protein shaker with mixing ball. 28oz capacity perfect for pre and post-workout nutrition.',
    price: 14.99,
    originalPrice: 19.99,
    image: '/mockimages/mock1.png',
    images: [
      '/mockimages/mock1.png'
    ],
    category: "Accessories" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.6,
    reviewCount: 156,
    inStock: true,
    stock: 67,
    tags: ['new', 'accessories'],
    features: ['Leak-proof design', 'Mixing ball included', '28oz capacity', 'BPA-free plastic'],
    createdAt: new Date('2024-02-15')
  },
  {
    id: 'product-6',
    name: 'Training Joggers',
    description: 'Athletic fit joggers with tapered legs. Perfect for both training and casual wear.',
    price: 54.99,
    originalPrice: undefined,
    image: '/mockimages/mock2.png',
    images: [
      '/mockimages/mock2.png'
    ],
    category: "Men's Wear" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.7,
    reviewCount: 445,
    inStock: true,
    stock: 34,
    tags: ['new', 'bestseller'],
    features: ['Athletic fit', 'Tapered legs', 'Elastic waistband', 'Zip pockets'],
    availableColors: ['Black', 'Gray', 'Navy', 'Charcoal'],
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    variants: [
      { id: 'var-6-1', color: 'Black', size: 'M', price: 54.99, stock: 8 },
      { id: 'var-6-2', color: 'Black', size: 'L', price: 54.99, stock: 6 },
      { id: 'var-6-3', color: 'Gray', size: 'M', price: 54.99, stock: 4 },
      { id: 'var-6-4', color: 'Navy', size: 'L', price: 54.99, stock: 5 },
      { id: 'var-6-5', color: 'Charcoal', size: 'M', price: 54.99, stock: 3 }
    ],
    createdAt: new Date('2024-02-10')
  },
  {
    id: 'product-7',
    name: 'Gym Bag',
    description: 'Spacious duffel bag with shoe compartment. Fits all your gym essentials with room to spare.',
    price: 39.99,
    originalPrice: 49.99,
    image: '/mockimages/mock3.png',
    images: [
      '/mockimages/mock3.png',
      '/mockimages/mock4.png'
    ],
    category: "Accessories" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.5,
    reviewCount: 678,
    inStock: true,
    stock: 28,
    tags: ['featured', 'accessories'],
    features: ['Spacious main compartment', 'Shoe compartment', 'Water bottle pocket', 'Adjustable strap'],
    createdAt: new Date('2024-01-25')
  },
  {
    id: 'product-8',
    name: 'Crop Top',
    description: 'Cropped workout top with built-in bra. Stylish and functional for your gym sessions.',
    price: 24.99,
    originalPrice: undefined,
    image: '/mockimages/mock4.png',
    images: [
      '/mockimages/mock4.png'
    ],
    category: "Women's Wear" as ProductCategory,
    brand: 'IronFlex',
    rating: 4.6,
    reviewCount: 234,
    inStock: true,
    stock: 45,
    tags: ['new', 'trending'],
    features: ['Built-in bra support', 'Moisture-wicking', 'Crop length', 'Stretch fabric'],
    createdAt: new Date('2024-02-05')
  }
];

// Generate additional gym products
function generateAdditionalGymProducts(count: number): Product[] {
  const products: Product[] = [];
  const menTops = ['Tank Top', 'T-Shirt', 'Long Sleeve', 'Hoodie', 'Crew Neck'];
  const menBottoms = ['Joggers', 'Shorts', 'Training Pants', 'Sweatpants'];
  const womenTops = ['Crop Top', 'Sports Bra', 'Tank Top', 'T-Shirt', 'Long Sleeve'];
  const womenBottoms = ['Leggings', 'Shorts', 'Training Pants', 'Capris'];
  const accessories = ['Gym Bag', 'Shaker Bottle', 'Water Bottle', 'Lifting Straps', 'Gloves', 'Towel'];

  const productNames = [
    ...menTops.map(name => `Men's ${name}`),
    ...menBottoms.map(name => `Men's ${name}`),
    ...womenTops.map(name => `Women's ${name}`),
    ...womenBottoms.map(name => `Women's ${name}`),
    ...accessories
  ];

  for (let i = 0; i < count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const productName = productNames[Math.floor(Math.random() * productNames.length)];
    const mockImageNum = ((i % 4) + 1);

    const product: Product = {
      id: `gym-product-${i + 1}`,
      name: `IronFlex ${productName}`,
      description: `Premium ${productName.toLowerCase()} designed for serious athletes. Built to perform during intense training sessions.`,
      price: Math.floor(Math.random() * 60) + 15,
      originalPrice: Math.random() > 0.7 ? Math.floor(Math.random() * 30) + 30 : undefined,
      image: `/mockimages/mock${mockImageNum}.png`,
      images: [
        `/mockimages/mock${mockImageNum}.png`,
        `/mockimages/mock${((mockImageNum % 4) + 1)}.png`
      ],
      category,
      brand: 'IronFlex',
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      reviewCount: Math.floor(Math.random() * 900) + 100,
      inStock: Math.random() > 0.1,
      stock: Math.floor(Math.random() * 50) + 10,
      tags: ['featured', 'new', 'sale', 'bestseller', 'trending'].slice(0, Math.floor(Math.random() * 2) + 1),
      features: [
        'Premium quality fabric',
        'Moisture-wicking technology',
        'Athletic fit design',
        'Durable construction'
      ],
      createdAt: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000)
    };
    products.push(product);
  }

  return products;
}

// Combine fixed and generated products
const allProducts = [...gymProducts, ...generateAdditionalGymProducts(42)];

export function generateProducts(count: number): Product[] {
  return allProducts.slice(0, count);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return allProducts.filter(product => product.category === category);
}

export function getFeaturedProducts(count: number = 8): Product[] {
  return allProducts
    .filter(product => product.tags.includes('featured'))
    .slice(0, count);
}

export function getNewArrivals(count: number = 8): Product[] {
  return allProducts
    .filter(product => product.tags.includes('new'))
    .slice(0, count);
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return allProducts.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.brand.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
}

export function getProductById(id: string): Product | undefined {
  return allProducts.find(product => product.id === id);
}

export function getRelatedProducts(product: Product, count: number = 4): Product[] {
  return allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, count);
}