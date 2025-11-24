"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
  badge?: string;
}

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

function PricingCard({ tier, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={cn(
        "relative flex flex-col rounded-2xl border p-8",
        tier.highlighted
          ? "border-primary bg-primary/5 shadow-xl scale-105 z-10"
          : "bg-card"
      )}
    >
      {tier.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
            {tier.badge}
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className="mb-2 text-xl font-semibold">{tier.name}</h3>
        <p className="text-sm text-muted-foreground">{tier.description}</p>
      </div>

      <div className="mb-6">
        <span className="text-4xl font-bold">{tier.price}</span>
        {tier.period && (
          <span className="text-muted-foreground">/{tier.period}</span>
        )}
      </div>

      <ul className="mb-8 flex-1 space-y-3">
        {tier.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        className={cn(
          "w-full",
          tier.highlighted
            ? ""
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        )}
        variant={tier.highlighted ? "default" : "secondary"}
        size="lg"
      >
        {tier.cta}
      </Button>
    </motion.div>
  );
}

interface PricingCardsProps {
  tiers: PricingTier[];
  title?: string;
  subtitle?: string;
}

export function PricingCards({
  tiers,
  title = "Simple, Transparent Pricing",
  subtitle = "Choose the plan that's right for your business",
}: PricingCardsProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">{subtitle}</p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
          {tiers.map((tier, index) => (
            <PricingCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export const defaultPricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$49",
    period: "month",
    description: "Perfect for small teams getting started with AI recruiting",
    features: [
      "Up to 50 candidate searches/month",
      "Basic AI matching",
      "Email support",
      "1 team member",
      "Standard integrations",
    ],
    cta: "Start Free Trial",
  },
  {
    name: "Professional",
    price: "$149",
    period: "month",
    description: "For growing teams that need more power",
    features: [
      "Unlimited candidate searches",
      "Advanced AI matching with 95%+ accuracy",
      "Priority support",
      "Up to 10 team members",
      "All integrations + API access",
      "Custom workflows",
      "Analytics dashboard",
    ],
    cta: "Start Free Trial",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with custom needs",
    features: [
      "Everything in Professional",
      "Unlimited team members",
      "Dedicated account manager",
      "Custom AI model training",
      "SSO & advanced security",
      "SLA guarantee",
      "On-premise deployment option",
    ],
    cta: "Contact Sales",
  },
];
