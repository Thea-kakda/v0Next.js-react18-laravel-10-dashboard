"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, X, Zap, Building2, Crown, HelpCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const plans = [
  {
    id: "basic",
    name: "Basic",
    icon: Zap,
    monthlyPrice: 14.99,
    yearlyPrice: 149.99,
    description: "Perfect for individuals and small projects",
    features: [
      { name: "Free Setup", included: true },
      { name: "Bandwidth Limit 10 GB", included: true },
      { name: "20 User Connection", included: true },
      { name: "Analytics Report", included: true },
      { name: "Public API Access", included: false },
      { name: "Plugins Integration", included: false },
      { name: "Custom Content Management", included: false },
      { name: "24/7 Support", included: false },
    ],
    trialDays: 14,
    popular: false,
  },
  {
    id: "standard",
    name: "Standard",
    icon: Building2,
    monthlyPrice: 49.99,
    yearlyPrice: 499.99,
    description: "Great for growing businesses and teams",
    features: [
      { name: "Free Setup", included: true },
      { name: "Bandwidth Limit 50 GB", included: true },
      { name: "100 User Connection", included: true },
      { name: "Analytics Report", included: true },
      { name: "Public API Access", included: true },
      { name: "Plugins Integration", included: true },
      { name: "Custom Content Management", included: false },
      { name: "24/7 Support", included: true },
    ],
    trialDays: 30,
    popular: true,
  },
  {
    id: "premium",
    name: "Premium",
    icon: Crown,
    monthlyPrice: 89.99,
    yearlyPrice: 899.99,
    description: "Advanced features for large organizations",
    features: [
      { name: "Free Setup", included: true },
      { name: "Unlimited Bandwidth", included: true },
      { name: "Unlimited User Connection", included: true },
      { name: "Advanced Analytics Report", included: true },
      { name: "Public API Access", included: true },
      { name: "Plugins Integration", included: true },
      { name: "Custom Content Management", included: true },
      { name: "24/7 Priority Support", included: true },
    ],
    trialDays: 30,
    popular: false,
  },
]

const faqs = [
  {
    question: "Can I change my plan later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers for annual plans.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes, all plans come with a free trial period. No credit card required to start.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "You can cancel your subscription at any time with no cancellation fees.",
  },
]

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const { toast } = useToast()

  const handleSelectPlan = (planId: string, planName: string) => {
    setSelectedPlan(planId)
    toast({
      title: "Plan selected",
      description: `You've selected the ${planName} plan. Proceeding to checkout...`,
    })
  }

  const calculateSavings = (monthly: number, yearly: number) => {
    const monthlyCost = monthly * 12
    const savings = ((monthlyCost - yearly) / monthlyCost) * 100
    return Math.round(savings)
  }

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">Choose Your Plan</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Select the perfect plan for your needs. All plans include a free trial with no credit card required.
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <span
            className={cn(
              "text-sm font-medium",
              billingCycle === "monthly" ? "text-foreground" : "text-muted-foreground",
            )}
          >
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
              billingCycle === "yearly" ? "bg-primary" : "bg-muted",
            )}
          >
            <span
              className={cn(
                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                billingCycle === "yearly" ? "translate-x-6" : "translate-x-1",
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm font-medium",
              billingCycle === "yearly" ? "text-foreground" : "text-muted-foreground",
            )}
          >
            Yearly
          </span>
          {billingCycle === "yearly" && (
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">Save up to 17%</Badge>
          )}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-8 md:grid-cols-3">
        {plans.map((plan) => {
          const Icon = plan.icon
          const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice
          const savings = calculateSavings(plan.monthlyPrice, plan.yearlyPrice)

          return (
            <Card
              key={plan.id}
              className={cn(
                "bg-card border-border relative transition-all hover:shadow-lg",
                plan.popular && "border-primary shadow-lg scale-105",
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">Most Popular</Badge>
                </div>
              )}
              <CardContent className="p-6">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-2">
                    <span className="text-5xl font-bold text-primary">${price}</span>
                    <span className="text-muted-foreground">/{billingCycle === "monthly" ? "mo" : "yr"}</span>
                  </div>

                  {billingCycle === "yearly" && (
                    <p className="text-sm text-emerald-400">Save {savings}% with yearly billing</p>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      )}
                      <span className={cn("text-sm", feature.included ? "text-foreground" : "text-muted-foreground")}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={cn("w-full", plan.popular ? "bg-primary hover:bg-primary/90" : "bg-transparent")}
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => handleSelectPlan(plan.id, plan.name)}
                >
                  {selectedPlan === plan.id ? "Selected" : "Get Started"}
                </Button>

                <p className="text-center text-xs text-muted-foreground mt-4">
                  Start Your {plan.trialDays} Day Free Trial
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Feature Comparison Table */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Compare Plans</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Features</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="pb-3 text-center text-sm font-medium text-muted-foreground">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {plans[0].features.map((_, featureIndex) => (
                  <tr key={featureIndex}>
                    <td className="py-3 text-sm">{plans[0].features[featureIndex].name}</td>
                    {plans.map((plan) => (
                      <td key={plan.id} className="py-3 text-center">
                        {plan.features[featureIndex].included ? (
                          <Check className="h-5 w-5 text-emerald-400 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex gap-3">
                  <HelpCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-2">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card className="bg-primary text-primary-foreground border-0">
        <CardContent className="p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Our team is here to help you choose the right plan for your needs. Contact us for a personalized
            consultation.
          </p>
          <Button variant="secondary" size="lg" className="bg-white text-primary hover:bg-white/90">
            Contact Sales
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
