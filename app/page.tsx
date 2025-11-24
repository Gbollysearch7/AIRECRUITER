'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Sparkles,
  TrendingUp,
  Target,
  Clock,
  Shield,
  CheckCircle2,
  Star,
  ArrowRight,
  HeadphonesIcon,
  UserCheck,
  Brain,
  Layers,
  Workflow,
  CircuitBoard,
  Gauge,
  MessageCircle,
  Zap,
  Database,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeoThemeToggle } from '@/components/NeoThemeToggle';
import { ScrollProgress } from '@/components/ScrollProgress';
import { useRouter } from 'next/navigation';
import { FeaturesSectionWithCardGradient } from '@/components/ui/feature-section-with-card-gradient';
import { TestimonialsColumns } from '@/components/ui/testimonials-columns';
import { LogosCarousel, ExampleLogos } from '@/components/ui/logos-carousel';
import { PricingCards } from '@/components/ui/pricing-cards';
import { RadialOrbitalTimeline } from '@/components/ui/radial-orbital-timeline';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="flex items-center space-x-2 cursor-pointer">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">Talist.ai</span>
            </a>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                How it Works
              </a>
              <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Sign In
              </a>
              <NeoThemeToggle />
              <Button
                className="bg-primary text-white hover:bg-primary/90"
                onClick={() => router.push('/dashboard')}
              >
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Animated Background Gradient */}
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 md:pt-28 md:pb-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              Your AI Recruitment Partner
            </motion.div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Find top passive candidates
              <br />
              <span className="text-primary">faster with AI</span>
            </h1>

            {/* Subheadline - From Pitch Deck */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              An AI recruitment platform that helps you find top passive candidates faster,
              save hours on manual sourcing, and get on-demand support every step of the way.
            </p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-3xl mx-auto mb-8"
            >
              <Card className="p-2 shadow-lg border-border">
                <div className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-muted-foreground ml-3" />
                  <Input
                    type="text"
                    placeholder="Describe the role, skills, and experience you need..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    className="flex-1 border-0 bg-transparent text-base focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/60"
                  />
                  <Button
                    onClick={handleSearch}
                    size="lg"
                    className="bg-primary text-white hover:bg-primary/90"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </Card>
              <p className="text-sm text-muted-foreground mt-3">
                See results in minutes — not weeks. No credit card required.
              </p>
            </motion.div>

            {/* Key Outcome Stats - From Pitch Deck */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto pt-12 mt-12 border-t border-border"
            >
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">+95%</div>
                <div className="text-sm text-muted-foreground font-medium">Faster Shortlisting</div>
                <div className="text-xs text-muted-foreground mt-1">Get near-instant results</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">+85%</div>
                <div className="text-sm text-muted-foreground font-medium">More Qualified Candidates</div>
                <div className="text-xs text-muted-foreground mt-1">AI finds high-fit talent</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">-80%</div>
                <div className="text-sm text-muted-foreground font-medium">Cost per Hire</div>
                <div className="text-xs text-muted-foreground mt-1">Reduce agency dependency</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="border-b border-border bg-muted/30">
        <LogosCarousel
          logos={ExampleLogos}
          title="Trusted by recruiters at leading companies"
        />
      </section>

      {/* Key Outcomes Section - From Pitch Deck */}
      <section className="py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary">Key Outcomes</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Talist.ai delivers
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Reach Hidden Talent Instantly",
                description: "Find and connect with top passive candidates your competitors can't.",
                icon: <UserCheck className="w-8 h-8" />,
                stat: "+95%",
                statLabel: "Faster"
              },
              {
                title: "Save Hours of Work",
                description: "Automate the sourcing and screening, so your team can focus on real conversations.",
                icon: <Clock className="w-8 h-8" />,
                stat: "10x",
                statLabel: "Productivity"
              },
              {
                title: "Hire Faster and Smarter",
                description: "See qualified candidates sooner and make better hiring decisions with ease.",
                icon: <TrendingUp className="w-8 h-8" />,
                stat: "+85%",
                statLabel: "Quality"
              }
            ].map((outcome, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="p-8 h-full border-border hover:border-primary/50 hover:shadow-xl transition-all text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                    {outcome.icon}
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">{outcome.stat}</div>
                  <div className="text-xs text-muted-foreground mb-4">{outcome.statLabel}</div>
                  <h3 className="text-xl font-semibold mb-3">{outcome.title}</h3>
                  <p className="text-muted-foreground">{outcome.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/30 border-b border-border overflow-hidden">
        <TestimonialsColumns
          title="Loved by recruiters"
          subtitle="See why hiring teams choose Talist.ai"
          testimonials={[
            {
              name: "Danny Wong",
              role: "Talent Acquisition",
              company: "HSBC",
              content: "I didn't need a demo to get it. You type what you want, and the right candidates show up. It's that simple.",
              rating: 5,
            },
            {
              name: "Sarah Chen",
              role: "Head of Recruiting",
              company: "Tech Startup",
              content: "We filled 3 senior engineering roles in 2 weeks. The AI actually understands what we're looking for beyond keywords.",
              rating: 5,
            },
            {
              name: "Michael Torres",
              role: "VP of People",
              company: "Growth Company",
              content: "Finally, a tool that saves my recruiters from endless LinkedIn scrolling. The quality of matches is incredible.",
              rating: 5,
            },
            {
              name: "Emily Zhang",
              role: "HR Director",
              company: "Fintech Inc",
              content: "The semantic search is a game-changer. We're finding candidates we never would have discovered with traditional tools.",
              rating: 5,
            },
            {
              name: "James Park",
              role: "Recruiting Manager",
              company: "Scale-up",
              content: "Cut our time-to-hire by 60%. The AI pre-screens so effectively that almost every candidate we interview is a strong match.",
              rating: 5,
            },
            {
              name: "Lisa Martinez",
              role: "Chief People Officer",
              company: "Enterprise Corp",
              content: "Best investment we've made in recruiting technology. ROI was clear within the first month.",
              rating: 5,
            },
            {
              name: "David Kim",
              role: "Technical Recruiter",
              company: "SaaS Company",
              content: "The multi-source discovery is incredible. Found amazing candidates from GitHub and portfolios that LinkedIn never surfaced.",
              rating: 5,
            },
            {
              name: "Rachel Green",
              role: "Talent Partner",
              company: "Consulting Firm",
              content: "Our clients are impressed with the quality of candidates we present. Talist makes us look like heroes.",
              rating: 5,
            },
            {
              name: "Alex Thompson",
              role: "Founder",
              company: "Startup",
              content: "As a founder wearing many hats, having AI handle sourcing is invaluable. Found our first 5 engineers through Talist.",
              rating: 5,
            },
          ]}
          columns={3}
        />
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="border-b border-border">
        <RadialOrbitalTimeline
          title="Simple as using ChatGPT"
          subtitle="Describe the role like you're chatting with ChatGPT and the AI handles the rest"
          items={[
            {
              id: 1,
              title: "You Share the Role",
              description: "Just like using ChatGPT, describe the role, skills, and experience you need. The platform instantly understands and starts working for you.",
              icon: <MessageCircle className="w-6 h-6" />,
            },
            {
              id: 2,
              title: "AI Finds the Right Candidates",
              description: "Our semantic LLM scans profiles across the web to identify the most relevant matches. No keyword guessing, just accurate results powered by context.",
              icon: <Brain className="w-6 h-6" />,
            },
            {
              id: 3,
              title: "Review & Shortlist",
              description: "Get a ranked list of candidates with AI-powered match scores. Quickly identify the best fits and save your favorites.",
              icon: <Target className="w-6 h-6" />,
            },
            {
              id: 4,
              title: "You Connect and Hire",
              description: "Engage candidates across multiple channels. Focus on conversations and hiring, not searching.",
              icon: <UserCheck className="w-6 h-6" />,
            },
          ]}
        />
      </section>

      {/* Why Talist Section */}
      <section id="features" className="bg-muted/30 border-b border-border">
        <FeaturesSectionWithCardGradient
          title="Why Talist.ai?"
          subtitle="Built for Hiring Managers and HR — Powered by Real Data. Talist.ai uses live web data and semantic understanding to deliver accurate, high-quality matches fast."
          features={[
            {
              step: "AI-Powered",
              title: "Semantic AI Search",
              description: "Natural language search that understands context, not just keywords. Describe roles like you're chatting with a colleague.",
              icon: <Brain className="w-6 h-6" />,
            },
            {
              step: "Multi-Source",
              title: "Multi-Source Discovery",
              description: "Aggregate profiles from LinkedIn, GitHub, portfolios, and more. Find hidden talent your competitors miss.",
              icon: <Layers className="w-6 h-6" />,
            },
            {
              step: "Real-Time",
              title: "Real-Time Intelligence",
              description: "Access live, accurate profiles—not outdated databases. Always work with current information.",
              icon: <Database className="w-6 h-6" />,
            },
            {
              step: "Smart Scoring",
              title: "AI Match Scores",
              description: "AI-powered match scores based on skills, experience, and cultural fit. Prioritize the best candidates instantly.",
              icon: <Gauge className="w-6 h-6" />,
            },
            {
              step: "Automation",
              title: "Automated Workflows",
              description: "Set up AI agents to source candidates 24/7 on autopilot. Scale your recruiting without scaling your team.",
              icon: <Workflow className="w-6 h-6" />,
            },
            {
              step: "Support",
              title: "Priority Support",
              description: "Get on-demand support via WhatsApp and email. We're here to help you succeed every step of the way.",
              icon: <MessageCircle className="w-6 h-6" />,
            },
          ]}
        />
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-muted/30 border-b border-border">
        <PricingCards
          title="Hire faster with AI"
          subtitle="Without the manual work or recruiter fees"
          tiers={[
            {
              name: "Starter",
              price: "HKD 15k",
              period: "month",
              description: "Making your first AI-assisted hires",
              features: [
                "Up to 800 candidates / month",
                "Up to 3 active roles at a time",
                "Basic enrichment (LinkedIn + title insights)",
                "CSV export",
                "Email support (24-hour response)",
              ],
              cta: "Get Started",
            },
            {
              name: "Growth",
              price: "HKD 30k",
              period: "month",
              description: "Scaling teams hiring multiple roles",
              features: [
                "Everything in Starter plus:",
                "Up to 10,000 candidates / month",
                "Up to 10 active roles at a time",
                "Advanced enrichment (emails, phones, skills)",
                "WhatsApp + Priority Response",
              ],
              cta: "Get Started",
              highlighted: true,
              badge: "Most Popular",
            },
            {
              name: "Enterprise",
              price: "Custom",
              description: "For large firms hiring at scale",
              features: [
                "Everything in Growth plus:",
                "Unlimited searches (fair usage)",
                "Unlimited active roles",
                "ATS / CRM integration",
                "Dedicated Account Manager",
                "SLA-backed support",
              ],
              cta: "Contact Sales",
            },
          ]}
        />

        {/* Early Partner Bonus & Guarantee */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <Card className="p-8 border-2 border-primary/50 bg-primary/5 text-center">
              <Badge className="bg-primary text-white mb-4">Early Partner Bonus</Badge>
              <h3 className="text-2xl font-bold mb-4">For companies joining this week</h3>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div>
                  <div className="font-semibold mb-1">4x 1:1 Strategy Calls</div>
                  <p className="text-sm text-muted-foreground">Sessions to help you hire faster and smarter</p>
                </div>
                <div>
                  <div className="font-semibold mb-1">Priority Support Access</div>
                  <p className="text-sm text-muted-foreground">WhatsApp and email support for 30 days</p>
                </div>
                <div>
                  <div className="font-semibold mb-1">Personalised Setup</div>
                  <p className="text-sm text-muted-foreground">Help creating your first 3 searches</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300">
              <Shield className="w-5 h-5" />
              <span className="font-medium">30-day money-back guarantee</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              If you don't see quality candidates and faster hiring, we'll work with you personally until you do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Today's Offer
            </h2>
            <p className="text-xl text-white/80 mb-2">
              I'll Get You 2 Qualified Candidates in Our Next Demo
            </p>
            <p className="text-white/70 mb-8 max-w-2xl mx-auto">
              See real candidates found for your roles during the demo.
              You get speed, accuracy, and control—all in one simple platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
                onClick={() => router.push('/dashboard')}
              >
                Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <HeadphonesIcon className="w-4 h-4 mr-2" />
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">FAQ</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about Talist.ai
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How does Talist.ai find candidates?",
                a: "Talist.ai uses semantic AI to search across the web, including LinkedIn, GitHub, portfolios, and professional networks. Our LLM understands context and intent, not just keywords, to find the most relevant candidates for your roles."
              },
              {
                q: "We already have internal recruiters. Why do we need this?",
                a: "Your recruiters are spending 80% of their time on manual sourcing and screening. With AI handling the searching, they can focus on what matters most: building relationships, conducting interviews, and closing candidates."
              },
              {
                q: "How accurate are the match scores?",
                a: "Our semantic matching algorithm analyzes skills, experience, and context to deliver highly relevant candidates. Users typically see 85% more qualified candidates compared to traditional keyword-based searches."
              },
              {
                q: "Can I integrate Talist.ai with my existing ATS?",
                a: "Yes! Enterprise plans include ATS and CRM integrations. We support major platforms and can work with your team to set up custom integrations for your workflow."
              },
              {
                q: "What's the difference between Talist.ai and LinkedIn Recruiter?",
                a: "Unlike LinkedIn, Talist.ai searches across multiple sources and uses AI to understand what you're really looking for. You describe the role naturally, and our AI finds candidates you'd never discover through traditional Boolean searches."
              },
              {
                q: "Is there a free trial?",
                a: "We offer personalized demos where we'll find real candidates for your open roles. Book a demo to see Talist.ai in action with your actual hiring needs. Plus, all plans come with a 30-day money-back guarantee."
              }
            ].map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card className="p-6 border-border hover:border-primary/30 transition-all">
                  <h3 className="text-lg font-semibold mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <a href="/" className="flex items-center space-x-2 mb-4 w-fit cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Talist.ai</span>
              </a>
              <p className="text-sm text-muted-foreground mb-4 max-w-sm">
                Your AI recruitment partner. Find top passive candidates faster.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">Product</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
                <li><a href="#how-it-works" className="hover:text-foreground transition-colors">How it Works</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="/about" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="/blog" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="/contact" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm">Support</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Status</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Talist.ai. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-foreground transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
