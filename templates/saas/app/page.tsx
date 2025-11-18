import { Metadata } from 'next';
import Link from 'next/link';
import { FeatureCard } from '@/components/FeatureCard';
import { PricingCard } from '@/components/PricingCard';
import { Testimonial } from '@/components/Testimonial';
import { FAQ } from '@/components/FAQ';

export const metadata: Metadata = {
  title: 'MyApp - The Best SaaS Solution',
  description: 'Streamline your workflow with our powerful SaaS platform',
};

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Optimized for speed and performance to keep your team productive',
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    description: 'Enterprise-grade security with end-to-end encryption',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Get deep insights into your data with powerful analytics',
  },
  {
    icon: '🔄',
    title: 'Real-time Sync',
    description: 'Keep your team in sync with real-time collaboration',
  },
  {
    icon: '🎨',
    title: 'Customizable',
    description: 'Fully customizable to match your brand and workflow',
  },
  {
    icon: '🌐',
    title: 'API Access',
    description: 'Comprehensive API for seamless integrations',
  },
];

const pricing = [
  {
    name: 'Starter',
    price: 0,
    period: 'forever',
    features: [
      '5 projects',
      '10 GB storage',
      'Basic analytics',
      'Community support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: 19,
    period: 'month',
    features: [
      'Unlimited projects',
      '100 GB storage',
      'Advanced analytics',
      'Priority support',
      'Custom domain',
      'API access',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 99,
    period: 'month',
    features: [
      'Everything in Pro',
      'Unlimited storage',
      'Dedicated support',
      'Custom integrations',
      'SLA guarantee',
      'Advanced security',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechCorp',
    avatar: '/avatars/sarah.jpg',
    content: 'This platform has transformed how our team works. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager, StartupXYZ',
    avatar: '/avatars/michael.jpg',
    content: 'The best investment we made this year. ROI was immediate.',
    rating: 5,
  },
  {
    name: 'Emily Davis',
    role: 'Founder, CreativeStudio',
    avatar: '/avatars/emily.jpg',
    content: 'Simple, powerful, and exactly what we needed. Love it!',
    rating: 5,
  },
];

const faqs = [
  {
    question: 'How does the free trial work?',
    answer: 'Start with our Pro plan free for 14 days. No credit card required. Cancel anytime.',
  },
  {
    question: 'Can I change plans later?',
    answer: 'Yes! You can upgrade or downgrade your plan at any time from your account settings.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.',
  },
  {
    question: 'Is there a setup fee?',
    answer: 'No setup fees ever. Pay only for the plan you choose.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'Yes, we offer a 30-day money-back guarantee on all paid plans.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10"></div>
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
              Build Better Products Faster
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">
              The all-in-one platform that helps teams ship products 10x faster
              with powerful collaboration tools and insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/signup"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
              >
                Start Free Trial
              </Link>
              <Link
                href="/demo"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition"
              >
                Watch Demo
              </Link>
            </div>
            <p className="text-sm text-gray-200">
              ✓ No credit card required  ✓ 14-day free trial  ✓ Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-500 mb-8">Trusted by over 10,000 companies worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            <div className="text-3xl font-bold">COMPANY</div>
            <div className="text-3xl font-bold">BRAND</div>
            <div className="text-3xl font-bold">STARTUP</div>
            <div className="text-3xl font-bold">CORP</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Everything You Need</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful features to help your team collaborate and succeed
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">
              Choose the plan that's right for your team
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricing.map((plan, index) => (
              <PricingCard key={index} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Loved by Thousands</h2>
            <p className="text-xl text-gray-600">
              See what our customers have to say
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Testimonial key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQ key={index} {...faq} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of teams already using our platform to build better products
          </p>
          <Link
            href="/signup"
            className="inline-block bg-white text-blue-600 px-12 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
          >
            Start Your Free Trial
          </Link>
          <p className="mt-6 text-sm text-gray-200">
            No credit card required • 14-day free trial
          </p>
        </div>
      </section>
    </main>
  );
}
