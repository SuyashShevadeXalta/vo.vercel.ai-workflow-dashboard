'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Zap, Shield, Sparkles, ArrowRight, Box, Workflow, Bot } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const pricingTiers = [
  {
    name: 'Free',
    monthlyPrice: 0,
    description: 'Perfect for getting started',
    features: [
      '5 active workflows',
      '1,000 executions/month',
      'Basic integrations',
      'Community support',
      '7-day execution history',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 29,
    description: 'For growing teams and businesses',
    features: [
      'Unlimited workflows',
      '50,000 executions/month',
      'Premium integrations',
      'Priority support',
      '90-day execution history',
      'Advanced analytics',
      'Custom webhooks',
    ],
    cta: 'Start Pro Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 99,
    description: 'For large-scale operations',
    features: [
      'Everything in Pro',
      'Unlimited executions',
      'SSO & SAML',
      'Dedicated support',
      'Unlimited history',
      'Custom SLA',
      'On-premise option',
      'API rate limit boost',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export function LandingPage() {
  const [isAnnual, setIsAnnual] = useState(false)

  const getPrice = (monthlyPrice: number) => {
    if (monthlyPrice === 0) return 0
    return isAnnual ? Math.round(monthlyPrice * 0.8) : monthlyPrice
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Workflow className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">FlowForge</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Pricing</a>
            <a href="#docs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Docs</a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button 
                size="sm" 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        {/* Background gradient */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute top-1/4 right-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">AI-Powered Automation Platform</span>
            </div>
            <h1 className="mb-6 text-balance text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Automate Your
              <span className="bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text text-transparent"> Workflows </span>
              with AI
            </h1>
            <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl">
              Build intelligent automation workflows that learn and adapt. Connect your apps, 
              automate repetitive tasks, and let AI handle the complexity.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/auth/sign-up">
                <Button 
                  size="lg" 
                  className="group h-12 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg" className="h-12 px-8 text-base border-border/60 hover:bg-secondary">
                  Launch Dashboard
                </Button>
              </Link>
            </div>
          </div>

          {/* Feature highlights */}
          <div id="features" className="mt-20 grid gap-6 md:grid-cols-3">
            {[
              { icon: Zap, title: 'Lightning Fast', desc: 'Execute workflows in milliseconds with our optimized engine' },
              { icon: Shield, title: 'Enterprise Security', desc: 'SOC 2 compliant with end-to-end encryption' },
              { icon: Bot, title: 'AI-Powered', desc: 'Smart automation that learns from your patterns' },
            ].map((feature, i) => (
              <div key={i} className="group rounded-xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm transition-all hover:border-primary/40 hover:bg-card">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">Simple, Transparent Pricing</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Start free, scale as you grow. No hidden fees, no surprises.
            </p>
            
            {/* Billing Toggle */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <span className={cn(
                "text-sm font-medium transition-colors",
                !isAnnual ? "text-foreground" : "text-muted-foreground"
              )}>
                Monthly
              </span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className={cn(
                  "relative h-7 w-14 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isAnnual ? "bg-primary" : "bg-secondary"
                )}
                aria-label="Toggle billing period"
              >
                <span
                  className={cn(
                    "absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-foreground transition-transform",
                    isAnnual && "translate-x-7"
                  )}
                />
              </button>
              <span className={cn(
                "text-sm font-medium transition-colors",
                isAnnual ? "text-foreground" : "text-muted-foreground"
              )}>
                Annual
                <span className="ml-1.5 rounded-full bg-primary/20 px-2 py-0.5 text-xs text-primary">
                  Save 20%
                </span>
              </span>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {pricingTiers.map((tier, i) => (
              <div
                key={i}
                className={cn(
                  "relative rounded-2xl border p-8 transition-all",
                  tier.popular
                    ? "border-primary bg-gradient-to-b from-primary/10 to-transparent scale-105 shadow-xl shadow-primary/10"
                    : "border-border/60 bg-card/30 hover:border-border hover:bg-card/50"
                )}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="mb-2 text-xl font-semibold">{tier.name}</h3>
                  <p className="text-sm text-muted-foreground">{tier.description}</p>
                </div>
                <div className="mb-6">
                  <span className="text-4xl font-bold">
                    ${getPrice(tier.monthlyPrice)}
                  </span>
                  {tier.monthlyPrice > 0 && (
                    <span className="text-muted-foreground">/month</span>
                  )}
                  {isAnnual && tier.monthlyPrice > 0 && (
                    <div className="mt-1 text-sm text-muted-foreground">
                      <span className="line-through">${tier.monthlyPrice}</span>
                      <span className="ml-2 text-primary">billed annually</span>
                    </div>
                  )}
                </div>
                <ul className="mb-8 space-y-3">
                  {tier.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/sign-up">
                  <Button
                    className={cn(
                      "w-full",
                      tier.popular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border/40 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              Ready to automate your workflows?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Join thousands of teams using FlowForge to build intelligent automations.
            </p>
            <Link href="/auth/sign-up">
              <Button 
                size="lg" 
                className="h-12 px-8 text-base bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Box className="mr-2 h-5 w-5" />
                Start Free Trial
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Workflow className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">FlowForge</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 FlowForge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
