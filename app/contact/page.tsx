"use client";

import { Navbar } from "@/components/navbar";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-background">
      <Navbar />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-4 ">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-foreground">
            Get in Touch
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a question? We&apos;d love to hear from you. Send us a message
            and we&apos;ll respond as soon as possible.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-card rounded-lg border border-border p-8 text-center hover:shadow-md transition-all">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-accent/10 rounded-full">
                <Mail size={28} className="text-accent" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Email</h3>
            <p className="text-muted-foreground mb-4">anuradhapuracollection@gmail.com</p>
            <p className="text-sm text-muted-foreground">
              We&apos;ll get back to you within 24 hours
            </p>
          </div>

          <div className="bg-card rounded-lg border border-border p-8 text-center hover:shadow-md transition-all">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-accent/10 rounded-full">
                <Phone size={28} className="text-accent" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Phone</h3>
            <p className="text-muted-foreground mb-4">+94 78 512 9960</p>
            <p className="text-sm text-muted-foreground">Always open</p>
          </div>

          <div className="bg-card rounded-lg border border-border p-8 text-center hover:shadow-md transition-all">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-accent/10 rounded-full">
                <MapPin size={28} className="text-accent" />
              </div>
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              Address
            </h3>
            <p className="text-muted-foreground mb-2">Anuradhapura</p>
            <p className="text-sm text-muted-foreground">Anuradhapura, Sri Lanka</p>
          </div>
        </div>

        {/* <div className="max-w-2xl mx-auto bg-card rounded-lg border border-border p-8 md:p-12">
          <h2 className="text-2xl font-light text-foreground mb-8">
            Send us a Message
          </h2>

          {submitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
              <p className="font-medium">✓ Message sent successfully!</p>
              <p className="text-sm">
                Thank you for contacting us. We&apos;ll get back to you soon.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors resize-none"
                placeholder="Tell us more..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Message
            </button>
          </form>
        </div> */}
      </section>

      {/* FAQ Section */}
   <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-border">
  <h2 className="text-3xl font-light text-foreground mb-12 text-center">
    Quick Answers
  </h2>

  <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
    {[
      {
        q: "Are you always open?",
        a: "Yes, we are always open and available to serve you anytime.",
      },
      {
        q: "Do you offer Cash on Delivery (COD)?",
        a: "Yes! Cash on Delivery is available for all eligible orders.",
      },
      {
        q: "Do you deliver island-wide?",
        a: "Yes, we provide island-wide delivery across Sri Lanka.",
      },
      {
        q: "Do you offer customer support?",
        a: "Yes! We have dedicated support available via email, phone, and WhatsApp for all your questions.",
      },
    ].map((faq, i) => (
      <div
        key={i}
        className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-all"
      >
        <h3 className="font-medium text-foreground mb-2">{faq.q}</h3>
        <p className="text-sm text-muted-foreground">{faq.a}</p>
      </div>
    ))}
  </div>
</section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-sm text-muted-foreground">
            © 2024 Shop. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
