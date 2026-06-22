'use client'

import { Navbar } from '@/components/navbar'
import { Star, MessageCircle } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: '1',
      name: 'Jessica Martinez',
      role: 'Skincare Enthusiast',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      message: 'Amazing! The Vitamin C serum has completely transformed my skin. I&apos;ve noticed a significant brightening effect within 2 weeks. Highly recommend! 🌟',
      rating: 5,
      date: '2024-06-15',
      platform: 'WhatsApp',
    },
    {
      id: '2',
      name: 'Emily Thompson',
      role: 'Beauty Blogger',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      message: 'The night moisturizer is a game-changer for my dry skin. It&apos;s so rich and nourishing without feeling heavy. My skin looks plump and radiant every morning! 💙',
      rating: 5,
      date: '2024-06-12',
      platform: 'WhatsApp',
    },
    {
      id: '3',
      name: 'Sarah Johnson',
      role: 'Professional',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      message: 'I&apos;ve been using the acne facewash for a month and my breakouts have significantly reduced. The formula is gentle yet effective. Love it! ✨',
      rating: 5,
      date: '2024-06-10',
      platform: 'WhatsApp',
    },
    {
      id: '4',
      name: 'Michelle Adams',
      role: 'Dermatology Student',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      message: 'The retinol anti-aging cream is phenomenal. The ingredients are scientifically backed and the results are visible. No irritation, just pure efficacy! 🧴',
      rating: 5,
      date: '2024-06-08',
      platform: 'WhatsApp',
    },
    {
      id: '5',
      name: 'Lisa Chen',
      role: 'Health Coach',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      message: 'Finally found a brand that truly cares about ingredient quality. The rose hip oil has given my mature skin a new lease of life. Obsessed! 🌹',
      rating: 5,
      date: '2024-06-05',
      platform: 'WhatsApp',
    },
    {
      id: '6',
      name: 'Amanda Foster',
      role: 'Makeup Artist',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      message: 'The hydrating rose facewash is perfect for my sensitive skin. It cleanses without stripping and leaves my skin feeling so soft. Definitely repurchasing! 🧼',
      rating: 5,
      date: '2024-06-02',
      platform: 'WhatsApp',
    },
    {
      id: '7',
      name: 'Rachel Kim',
      role: 'Fitness Trainer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      message: 'Using the whole skincare routine now and I can&apos;t believe the difference. My skin has never looked better. Worth every penny! 💪✨',
      rating: 5,
      date: '2024-05-30',
      platform: 'WhatsApp',
    },
    {
      id: '8',
      name: 'Priya Sharma',
      role: 'Teacher',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      message: 'The eye cream has reduced my dark circles so much! I look well-rested even after long teaching hours. This is my new best friend! 👀',
      rating: 5,
      date: '2024-05-28',
      platform: 'WhatsApp',
    },
    {
      id: '9',
      name: 'Victoria Lopez',
      role: 'Entrepreneur',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      message: 'Impressed by the customer service and the quality of products. Ordered 3 times now and never disappointed. This brand is genuinely good! 🙌',
      rating: 5,
      date: '2024-05-25',
      platform: 'WhatsApp',
    },
  ]

  return (
    <div className="bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-foreground">
            Customer Testimonials
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join thousands of happy customers who have transformed their skincare journey with our premium products.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-secondary/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-primary mb-2">4.8/5</p>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-2">50K+</p>
              <p className="text-muted-foreground">Satisfied Customers</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-2">99%</p>
              <p className="text-muted-foreground">Recommendation Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-xl border border-border p-6 hover:border-primary/20 hover:shadow-md transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded-full">
                  <MessageCircle size={14} className="text-primary" />
                  <span className="text-xs font-medium text-primary">{testimonial.platform}</span>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Message */}
              <p className="text-foreground leading-relaxed mb-4">
                {testimonial.message}
              </p>

              {/* Date */}
              <p className="text-xs text-muted-foreground">
                {new Date(testimonial.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-4">
            Share Your Experience
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            We&apos;d love to hear about your skincare journey! Send us your feedback via WhatsApp and get exclusive rewards.
          </p>
          <a
            href="https://wa.me/?text=Hi%21%20I%20want%20to%20share%20my%20experience%20with%20your%20skincare%20products%21"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={20} />
            Share via WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 Shop. Thank you for your trust and support!
          </p>
        </div>
      </footer>
    </div>
  )
}
