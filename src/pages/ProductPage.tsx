import React from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { SITE_URL } from '../utils/constants';

// Sample product data - in a real app, this would come from an API or database
const sampleProducts = {
  'wireless-headphones': {
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation.',
    price: '$99.99'
  },
  'smartphone-case': {
    name: 'Smartphone Case',
    description: 'Durable protective case for your smartphone.',
    price: '$19.99'
  },
  'laptop-stand': {
    name: 'Laptop Stand',
    description: 'Ergonomic laptop stand for better posture and cooling.',
    price: '$49.99'
  }
};

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? sampleProducts[slug as keyof typeof sampleProducts] : null;

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">Product Not Found</h1>
        <p>The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 
        URL slugs improve SEO by making URLs more descriptive and keyword-rich.
        Search engines can better understand the page content from the URL structure.
        Slugs are user-friendly, memorable, and shareable compared to query parameters.
        They help with keyword targeting and can improve click-through rates in search results.
        Example: /products/wireless-headphones is better than /product?id=123 for SEO.
      */}
      <Helmet>
        <link rel="canonical" href={`${SITE_URL}/products/${slug}`} />
        <title>{product.name} - Our Store</title>
        <meta name="description" content={product.description} />
        <meta name="keywords" content={`${product.name}, buy, online store`} />
        {/* Open Graph meta tags for social media sharing */}
        <meta property="og:title" content={`${product.name} - Our Store`} /> {/* Title for social media shares */}
        <meta property="og:description" content={product.description} /> {/* Description for social media previews */}
        <meta property="og:image" content={`${SITE_URL}/images/products/${slug}.jpg`} /> {/* Product-specific image for social sharing */}
        <meta property="og:url" content={`${SITE_URL}/products/${slug}`} />
        <meta property="og:site_name" content="E-Visa Azerbaijan" />
        {/* Twitter Card meta tags for Twitter sharing */}
        <meta name="twitter:card" content="summary_large_image" /> {/* Large image card for better visibility */}
        <meta name="twitter:title" content={`${product.name} - Our Store`} /> {/* Title for Twitter shares */}
        <meta name="twitter:description" content={product.description} /> {/* Description for Twitter shares */}
      </Helmet>

      {/* 
        This component simulates rendering a product page using a templating engine like EJS.
        In EJS, you would use <%= product.name %> to insert dynamic content.
        Here, we use React's JSX to achieve similar dynamic rendering.
      */}
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <p className="text-2xl font-semibold text-green-600">{product.price}</p>
      <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add to Cart
      </button>
    </div>
  );
}