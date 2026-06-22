'use client'

import { Navbar } from '@/components/navbar'
import { promotions } from '@/lib/products'
import { Zap } from 'lucide-react'
import Link from 'next/link'

export default function PromotionsPage() {
  return (
    <div className="bg-background">
      <Navbar />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-foreground">
            Special Promotions
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don&apos;t miss our amazing deals and exclusive offers
          </p>
        </div>
      </section>

      {/* Promotions Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promotions.map((promo) => (
            <div
              key={promo.id}
              className="group bg-gradient-to-br from-card to-secondary rounded-lg border border-border p-8 hover:shadow-lg transition-all overflow-hidden relative"
            >
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full -mr-16 -mt-16" />

              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent font-semibold mb-3">
                      <Zap size={16} />
                      Limited Time
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-4xl font-light text-accent">{promo.discount}%</p>
                    <p className="text-xs text-muted-foreground">Off</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-medium text-foreground mb-2">{promo.title}</h3>
                  <p className="text-muted-foreground">{promo.description}</p>
                </div>

                <div className="space-y-3 pt-6">
                  <p className="text-sm text-muted-foreground">
                    Valid until: <span className="font-medium text-foreground">{promo.validUntil}</span>
                  </p>

                  <Link
                    href="/"
                    className="block w-full text-center bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
        <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-12 md:p-16 text-center text-primary-foreground space-y-6">
          <h2 className="text-3xl md:text-4xl font-light">Exclusive Member Benefits</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Join our community and get early access to new products, exclusive discounts, and special promotions
          </p>
          <Link
            href="/"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Explore Products
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-t border-border pt-16">
        <h2 className="text-3xl font-light text-foreground mb-12 text-center">Frequently Asked Questions</h2>

        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              q: 'How do I redeem a promotion?',
              a: 'Promotions are automatically applied at checkout. Simply add items to your cart and the discount will be calculated based on applicable promotions.',
            },
            {
              q: 'Can promotions be combined?',
              a: 'Most promotions cannot be combined. The best available discount will automatically be applied to your order.',
            },
            {
              q: 'What is the return policy?',
              a: 'We offer a 30-day money-back guarantee on all products. If you&apos;re not satisfied, simply contact us for a full refund.',
            },
            {
              q: 'Are there any restrictions?',
              a: 'Promotions may not be available on certain items or with other offers. Check individual product pages for details.',
            },
          ].map((faq, i) => (
            <div key={i} className="border border-border rounded-lg p-6 hover:bg-muted/50 transition-colors">
              <h3 className="font-medium text-foreground mb-3">{faq.q}</h3>
              <p className="text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section> */}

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
