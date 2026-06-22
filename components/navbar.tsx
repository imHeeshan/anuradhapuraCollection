'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-light tracking-tight text-foreground hover:text-primary transition-colors">
            Shop
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-sm text-foreground hover:text-primary transition-colors">
              Products
            </Link>
            <Link href="/promotions" className="text-sm text-foreground hover:text-primary transition-colors">
              Promotions
            </Link>
            <Link href="/about" className="text-sm text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/testimonials" className="text-sm text-foreground hover:text-primary transition-colors">
              Testimonials
            </Link>
            <Link href="/contact" className="text-sm text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link href="/" className="block px-2 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Home
            </Link>
            <Link href="/products" className="block px-2 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Products
            </Link>
            <Link href="/promotions" className="block px-2 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Promotions
            </Link>
            <Link href="/about" className="block px-2 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              About
            </Link>
            <Link href="/testimonials" className="block px-2 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Testimonials
            </Link>
            <Link href="/contact" className="block px-2 py-2 text-foreground hover:bg-muted rounded-lg transition-colors">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
