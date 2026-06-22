'use client'

import Link from 'next/link'
import { MessageCircle, Star } from 'lucide-react'
import { Product } from '@/lib/products'
import { log } from 'console'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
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
  return (
    <Link href={`/product/${product.id}`}>
      <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer h-full flex flex-col">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-secondary aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center backdrop-blur-sm">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}
          <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm text-primary-foreground px-2.5 py-1 rounded-full text-xs font-semibold">
            {product.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  className={i < Math.floor(product.rating) ? 'fill-accent text-accent' : 'text-border'}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground font-medium">
              {product.rating}
            </span>
          </div>

          {/* Description snippet */}
          <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-grow">
            {product.description}
          </p>

          {/* Price and Action */}
          <div className="flex items-center justify-between gap-2 pt-3 border-t border-border">
            <div>
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-lg font-bold text-primary">{product.price} LKR</p>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault()
                handleWhatsAppClick(e as any)
              }}
              className="bg-primary/10 hover:bg-primary/20 text-primary p-2.5 rounded-lg transition-colors flex-shrink-0 cursor-pointer"
              aria-label="Contact via WhatsApp"
              title="Contact via WhatsApp"
            >
              <MessageCircle size={20} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
