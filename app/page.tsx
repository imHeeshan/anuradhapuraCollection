'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/navbar'
import { ProductCard } from '@/components/product-card'
import { BannerSlider, BannerSlide } from '@/components/banner-slider'
import { products, Product } from '@/lib/products'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const PRODUCTS_PER_PAGE = 6

const bannerSlides: BannerSlide[] = [
  {
    id: '1',
    title: 'Glow Beyond Expectations',
    subtitle: 'Premium Skincare',
    description: 'Experience luxury skincare with our curated collection of serums, creams, and facewashes designed for radiant skin.',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1200&h=600&fit=crop',
    ctaText: 'Explore Collection',
    ctaLink: '/products',
  },
  {
    id: '2',
    title: 'Anti-Aging Excellence',
    subtitle: 'Advanced Formulations',
    description: 'Discover our scientifically-proven retinol and peptide treatments that visibly reduce fine lines and restore firmness.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&h=600&fit=crop',
    ctaText: 'Shop Anti-Aging',
    ctaLink: '/products',
  },
  {
    id: '3',
    title: 'Summer Fresh Glow',
    subtitle: 'Seasonal Collection',
    description: 'Stay hydrated and protected with our lightweight, refreshing skincare range perfect for warm weather.',
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=1200&h=600&fit=crop',
    ctaText: 'Shop Summer Collection',
    ctaLink: '/promotions',
  },
]

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([])

  useEffect(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
    const endIndex = startIndex + PRODUCTS_PER_PAGE
    setDisplayedProducts(products.slice(startIndex, endIndex))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentPage])

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE)

  return (
    <div className="bg-background">
      <Navbar />

      {/* Banner Slider */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <BannerSlider slides={bannerSlides} autoPlay autoPlayInterval={6000} />
      </section>

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-foreground">
            Featured Skincare Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked skincare essentials for a radiant, healthy complexion
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-border text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-10 h-10 rounded-lg transition-colors ${
                    currentPage === i + 1
                      ? 'bg-primary text-primary-foreground'
                      : 'border border-border text-foreground hover:bg-muted'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-border text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Page {currentPage} of {totalPages}
          </p>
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
