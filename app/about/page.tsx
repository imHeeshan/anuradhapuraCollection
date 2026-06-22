'use client'

import { Navbar } from '@/components/navbar'
import { Heart, Leaf, Sparkles, Award } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'We prioritize your satisfaction with premium quality products and exceptional service.',
    },
    {
      icon: Leaf,
      title: 'Natural & Pure',
      description: 'All our skincare products are formulated with natural ingredients and tested for purity.',
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Continuously developing advanced skincare solutions backed by scientific research.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Award-winning formulations trusted by thousands of satisfied customers worldwide.',
    },
  ]

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    },
    {
      name: 'Emma Davis',
      role: 'Head of Product',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    },
    {
      name: 'Lisa Chen',
      role: 'Skincare Specialist',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    },
    {
      name: 'Maya Patel',
      role: 'Customer Care Lead',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    },
  ]

  return (
    <div className="bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-foreground">
            About Our Story
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Founded on the belief that everyone deserves access to premium skincare, we&apos;ve been committed to delivering transformative beauty products since 2018.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 ">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-light text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We believe that skincare is not just about vanity—it&apos;s about self-care, confidence, and wellbeing. Our mission is to create scientifically-formulated products that deliver visible results while being kind to your skin and the environment.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every product in our collection is carefully crafted with premium ingredients, tested for efficacy, and designed to transform your daily skincare routine into a luxurious ritual.
              </p>
            </div>
          </div>
          <div className="bg-secondary rounded-2xl aspect-square overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop"
              alt="Our Mission"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-foreground mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide every decision we make and every product we create.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div key={value.title} className="bg-card rounded-xl p-6 text-center border border-border hover:border-primary/20 transition-colors">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Icon size={24} className="text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>


      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">50K+</p>
              <p className="text-primary-foreground/80">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">12</p>
              <p className="text-primary-foreground/80">Premium Products</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">6+</p>
              <p className="text-primary-foreground/80">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">4.8/5</p>
              <p className="text-primary-foreground/80">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 Shop. Crafted with care for your skincare journey.
          </p>
        </div>
      </footer>
    </div>
  )
}
