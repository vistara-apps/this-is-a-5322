import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Activity, 
  Search, 
  Brain, 
  TrendingUp, 
  Clock, 
  Users,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const features = [
  {
    name: 'Real-time Monitoring',
    description: 'Stream and monitor posts and comments from specified subreddits and keywords in real-time.',
    icon: Activity,
  },
  {
    name: 'Historical Data Search',
    description: 'Query vast amounts of past Reddit data by keyword, user, or date range.',
    icon: Search,
  },
  {
    name: 'AI-Powered Insights',
    description: 'Get concise summaries of discussions and identify core themes using advanced AI.',
    icon: Brain,
  },
  {
    name: 'Sentiment Analysis',
    description: 'Quantify user sentiment and pinpoint specific product feedback automatically.',
    icon: TrendingUp,
  },
]

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: [
      '3 monitoring queries',
      '7 days of data history',
      'Basic AI summaries',
      'Email support'
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    price: '$29',
    period: 'per month',
    features: [
      '25 monitoring queries',
      '90 days of data history',
      'Advanced AI analysis',
      'Sentiment tracking',
      'Custom alerts',
      'Priority support'
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: 'per month',
    features: [
      'Unlimited queries',
      'Full historical data',
      'Custom AI models',
      'API access',
      'Team collaboration',
      'SLA guarantee',
      'Dedicated support'
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-surface shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">Reddit Pulse</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-text-secondary hover:text-text-primary">
                Sign in
              </Link>
              <Link to="/signup" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-surface sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-bold text-text-primary sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Uncover actionable</span>{' '}
                  <span className="block text-primary xl:inline">insights from Reddit</span>
                </h1>
                <p className="mt-3 text-base text-text-secondary sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Monitor, analyze, and summarize Reddit discussions for market intelligence. 
                  Turn conversations into competitive advantages with AI-powered insights.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <Link
                      to="/signup"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90 md:py-4 md:text-lg md:px-10"
                    >
                      Start Free Trial
                    </Link>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <a
                      href="#features"
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-background hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-56 w-full bg-gradient-to-br from-primary/20 to-accent/20 sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center">
            <div className="text-6xl opacity-20">📊</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-bold tracking-tight text-text-primary sm:text-4xl">
              Everything you need for Reddit intelligence
            </p>
            <p className="mt-4 max-w-2xl text-xl text-text-secondary lg:mx-auto">
              Powerful tools to monitor, analyze, and extract insights from Reddit discussions.
            </p>
          </div>

          <div className="mt-10">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
              {features.map((feature) => (
                <div key={feature.name} className="relative">
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-text-primary">{feature.name}</p>
                  <dd className="mt-2 ml-16 text-base text-text-secondary">{feature.description}</dd>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-surface">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl lg:text-5xl">
              Choose your plan
            </h2>
            <p className="mt-3 max-w-4xl mx-auto text-xl text-text-secondary sm:mt-5 sm:text-2xl">
              Start free and scale as your needs grow
            </p>
          </div>

          <div className="mt-12 space-y-4 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6 lg:max-w-4xl lg:mx-auto xl:max-w-none xl:mx-0 xl:grid-cols-3">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`border border-gray-200 rounded-lg shadow-sm divide-y divide-gray-200 ${
                  tier.popular ? 'border-primary ring-2 ring-primary' : ''
                }`}
              >
                <div className="p-6">
                  {tier.popular && (
                    <p className="text-xs font-semibold text-primary uppercase tracking-wide">
                      Most Popular
                    </p>
                  )}
                  <h3 className="text-lg leading-6 font-medium text-text-primary">{tier.name}</h3>
                  <p className="mt-4 text-sm text-text-secondary">
                    <span className="text-4xl font-bold text-text-primary">{tier.price}</span>
                    <span className="text-base font-medium text-text-secondary">/{tier.period}</span>
                  </p>
                  <Link
                    to="/signup"
                    className={`mt-8 block w-full py-2 px-4 border border-transparent rounded-md text-sm font-medium text-center ${
                      tier.popular
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-background text-primary hover:bg-gray-50'
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
                <div className="pt-6 pb-8 px-6">
                  <h4 className="text-xs font-medium text-text-primary uppercase tracking-wide">
                    What's included
                  </h4>
                  <ul className="mt-6 space-y-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex space-x-3">
                        <CheckCircle className="flex-shrink-0 h-5 w-5 text-accent" />
                        <span className="text-sm text-text-secondary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            <span className="block">Ready to get started?</span>
            <span className="block">Start monitoring Reddit today.</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-blue-200">
            Join thousands of product teams using Reddit Pulse for market intelligence.
          </p>
          <Link
            to="/signup"
            className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-white hover:bg-blue-50 sm:w-auto"
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-surface">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">
          <div className="flex justify-center space-x-6 md:order-2">
            <p className="text-text-secondary text-sm">
              © 2024 Reddit Pulse. All rights reserved.
            </p>
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <p className="text-center text-base text-text-secondary">
              Uncover actionable insights from Reddit discussions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}