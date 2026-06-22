'use client'

import { Navbar } from '@/components/navbar'
import { products } from '@/lib/products'
import { MessageCircle, Star, ArrowLeft, Share2 } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useState } from 'react'

export default function ProductDetails() {
  const params = useParams()
  const product = products.find((p) => p.id === params.id)
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="bg-background min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-light text-foreground mb-4">Product not found</h1>
          <Link href="/" className="text-primary hover:underline">
            Return to products
          </Link>
        </div>
      </div>
    )
  }

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
  e.preventDefault();
  e.stopPropagation();


  if (!product?.name) {
    alert("Product information is missing.");
    return;
  }

  const message = `Hi! I'm interested in:\n\n` +
    `Product: ${product.name}\n` +
    `Price: ${product.price || 'N/A'} LKR \n` +
    `Description: ${product.description || 'No description provided'}`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/94785129960?text=${encodedMessage}`;

  // More reliable way to open
  const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');


};

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <div className="bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b border-border">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>
      </div>

      {/* Product Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-square object-cover rounded-lg"
            />
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">{product.category}</p>
              <h1 className="text-4xl font-light text-foreground mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-border'}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} • {product.reviews} reviews
                </span>
              </div>

              <p className="text-3xl font-semibold text-foreground mb-4">{product.price} LKR</p>
              <p className="text-base text-muted-foreground leading-relaxed mb-6">{product.description}</p>

              {product.inStock ? (
                <p className="text-sm font-medium text-green-600 mb-6">✓ In Stock</p>
              ) : (
                <p className="text-sm font-medium text-destructive mb-6">Out of Stock</p>
              )}
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-4 pt-6 border-t border-border">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-foreground">Quantity:</label>
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-foreground hover:bg-muted transition-colors"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 text-foreground font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-foreground hover:bg-muted transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleWhatsAppClick}
                  className="flex-1 bg-accent hover:opacity-90 text-accent-foreground py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Contact via WhatsApp
                </button>
                <button className="p-3 border border-border text-foreground hover:bg-muted rounded-lg transition-colors">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-3 pt-6 border-t border-border text-sm">
              <p className="text-muted-foreground">
                <span className="font-medium text-foreground">Shipping:</span> Free shipping on orders over 50.00 LKR
              </p>
              <p className="text-muted-foreground">
                <span className="font-medium text-foreground">Support:</span> Contact us anytime for assistance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
          <h2 className="text-2xl font-light text-foreground mb-8">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`}>
                <div className="group bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-all">
                  <div className="relative overflow-hidden bg-muted aspect-square">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-foreground line-clamp-2 mb-2">{p.name}</h3>
                    <p className="text-lg font-semibold text-foreground">{p.price} LKR</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 Shop. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
