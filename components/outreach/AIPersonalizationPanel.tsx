'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Wand2,
  RefreshCw,
  Copy,
  Check,
  Zap,
  Brain,
  Target,
  TrendingUp,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface AIPersonalizationPanelProps {
  originalText: string;
  candidateName?: string;
  candidateTitle?: string;
  candidateCompany?: string;
  candidateSkills?: string[];
  onApply: (text: string) => void;
}

export function AIPersonalizationPanel({
  originalText,
  candidateName = 'John Doe',
  candidateTitle = 'Senior Software Engineer',
  candidateCompany = 'Tech Corp',
  candidateSkills = ['React', 'TypeScript', 'Node.js'],
  onApply,
}: AIPersonalizationPanelProps) {
  const { toast } = useToast();
  const [tone, setTone] = useState<string>('professional');
  const [length, setLength] = useState<string>('medium');
  const [isGenerating, setIsGenerating] = useState(false);
  const [improvedText, setImprovedText] = useState('');
  const [copied, setCopied] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const generateImprovement = async () => {
    setIsGenerating(true);

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate personalized content
    const firstName = candidateName.split(' ')[0];
    const improvements = [
      `Hi ${firstName},\n\nI was impressed by your work as ${candidateTitle} at ${candidateCompany}. Your expertise in ${candidateSkills.slice(0, 2).join(' and ')} particularly caught my attention.\n\nI'm reaching out because we have an exciting opportunity that aligns perfectly with your background in ${candidateSkills[0]}. Our team is building cutting-edge solutions, and we believe your experience would be a great fit.\n\nWould you be open to a brief call next week to discuss this further?\n\nBest regards`,
    ];

    const suggestionsList = [
      `Mention their recent work on ${candidateSkills[0]} projects`,
      `Reference their ${candidateTitle} experience`,
      `Highlight company culture fit`,
      `Include specific tech stack alignment: ${candidateSkills.join(', ')}`,
    ];

    setImprovedText(improvements[0]);
    setSuggestions(suggestionsList);
    setIsGenerating(false);

    toast({
      title: 'AI Personalization Complete',
      description: 'Email has been personalized based on candidate profile',
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(improvedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: 'Copied to clipboard',
      description: 'Personalized text has been copied',
    });
  };

  const handleApply = () => {
    onApply(improvedText);
    toast({
      title: 'Text applied',
      description: 'AI-improved content has been applied to your email',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold">AI Personalization</h3>
          <p className="text-sm text-muted-foreground">
            Let AI customize your message for this candidate
          </p>
        </div>
      </div>

      {/* Settings */}
      <Card className="p-4">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Tone</label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="casual">Casual & Friendly</SelectItem>
                <SelectItem value="formal">Formal</SelectItem>
                <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Length</label>
            <Select value={length} onValueChange={setLength}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="short">Short & Concise</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="detailed">Detailed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            onClick={generateImprovement}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 mr-2" />
                Generate Personalized Version
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Candidate Context */}
      <Card className="p-4">
        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
          <Brain className="w-4 h-4" />
          AI Understands:
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex items-start gap-2">
            <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground">
              Name: <span className="text-foreground font-medium">{candidateName}</span>
            </span>
          </div>
          <div className="flex items-start gap-2">
            <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground">
              Role: <span className="text-foreground font-medium">{candidateTitle}</span>
            </span>
          </div>
          <div className="flex items-start gap-2">
            <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground">
              Company: <span className="text-foreground font-medium">{candidateCompany}</span>
            </span>
          </div>
          <div className="flex items-start gap-2">
            <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground">
              Skills:{' '}
              <span className="text-foreground font-medium">{candidateSkills.join(', ')}</span>
            </span>
          </div>
        </div>
      </Card>

      {/* Generated Content */}
      {improvedText && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-4 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                AI-Personalized Version
              </h4>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
                <Button variant="ghost" size="sm" onClick={generateImprovement}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Textarea
              value={improvedText}
              onChange={(e) => setImprovedText(e.target.value)}
              rows={10}
              className="mb-3 font-mono text-sm"
            />
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Badge variant="secondary" className="text-xs">
                  <Target className="w-3 h-3 mr-1" />
                  Highly Personalized
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +35% Response Rate
                </Badge>
              </div>
              <Button onClick={handleApply} className="bg-primary">
                <Zap className="w-4 h-4 mr-2" />
                Apply to Email
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <Card className="p-4">
          <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <Target className="w-4 h-4" />
            AI Suggestions:
          </h4>
          <div className="space-y-2">
            {suggestions.map((suggestion, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-2 p-2 bg-muted/30 rounded-lg"
              >
                <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm">{suggestion}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {/* Best Practices */}
      <Card className="p-4 bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-sm mb-1 text-blue-900 dark:text-blue-100">
              Best Time to Send
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Based on {candidateName}'s timezone and engagement patterns, we recommend sending{' '}
              <span className="font-semibold">Tuesday at 10:00 AM PST</span> for optimal open rates.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
