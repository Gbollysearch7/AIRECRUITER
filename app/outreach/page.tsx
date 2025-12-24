'use client';

import { motion } from 'framer-motion';
import { Lock, Send, ArrowRight, Sparkles, Mail, FileText, Workflow } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AppLayout } from '@/components/layout/AppLayout';
import { useRouter } from 'next/navigation';

export default function OutreachPage() {
  const router = useRouter();

  return (
    <AppLayout>
      <div className="min-h-[80vh] flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full"
        >
          <Card className="relative overflow-hidden p-8 sm:p-12 text-center">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 to-transparent rounded-full -mr-32 -mt-32 blur-2xl" />

            <div className="relative">
              {/* Lock Icon */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mx-auto mb-6"
              >
                <Lock className="w-10 h-10 text-primary" />
              </motion.div>

              {/* Badge */}
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                <Sparkles className="w-3 h-3 mr-1.5" />
                Coming Soon
              </Badge>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-bold mb-3">
                Outreach Center
              </h1>

              {/* Description */}
              <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                Automated email sequences, templates, and campaign management for candidate outreach. This feature is currently being tested.
              </p>

              {/* Features Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left">
                {[
                  { icon: Mail, text: 'Email campaigns' },
                  { icon: FileText, text: 'Template library' },
                  { icon: Workflow, text: 'Automated sequences' },
                  { icon: Send, text: 'Bulk messaging' },
                ].map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 rounded-lg bg-muted/50"
                  >
                    <feature.icon className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  onClick={() => router.push('/search')}
                  className="w-full sm:w-auto bg-primary text-primary-foreground"
                >
                  Search Candidates
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => router.push('/lists')}
                  className="w-full sm:w-auto"
                >
                  View Saved Lists
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </AppLayout>
  );
}
