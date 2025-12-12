'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Paperclip,
  Eye,
  ChevronDown,
  Sparkles,
  AlertCircle,
  Check,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Candidate } from '@/lib/types/candidate';
import { emailTemplates } from '@/lib/api/email';
import { toast } from 'sonner';

interface ComposeEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidate?: Candidate;
  candidates?: Candidate[];
  onSend?: (result: { success: boolean; id?: string }) => void;
}

export function ComposeEmailModal({
  isOpen,
  onClose,
  candidate,
  candidates,
  onSend,
}: ComposeEmailModalProps) {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [showPreview, setShowPreview] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [customVariables, setCustomVariables] = useState<Record<string, string>>({
    companyName: '',
    jobTitle: '',
    recruiterName: '',
  });

  const recipients = candidates || (candidate ? [candidate] : []);
  const isBulk = recipients.length > 1;

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = Object.values(emailTemplates).find((t) => t.id === templateId);
    if (template) {
      setSubject(template.subject);
      setBody(template.html);
    }
  };

  const parseVariables = (text: string, candidateData?: Candidate) => {
    let parsed = text;
    const vars: Record<string, string> = {
      ...customVariables,
      firstName: candidateData?.name?.split(' ')[0] || '{{firstName}}',
      lastName: candidateData?.name?.split(' ').slice(1).join(' ') || '{{lastName}}',
      name: candidateData?.name || '{{name}}',
      company: candidateData?.company || '{{company}}',
      title: candidateData?.title || '{{title}}',
      email: candidateData?.email || '{{email}}',
    };

    Object.entries(vars).forEach(([key, value]) => {
      const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'g');
      parsed = parsed.replace(regex, value);
    });

    return parsed;
  };

  const handleSend = async () => {
    if (!subject.trim() || !body.trim()) {
      toast.error('Please fill in subject and body');
      return;
    }

    if (recipients.length === 0) {
      toast.error('No recipients selected');
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: isBulk ? 'bulk' : 'single',
          candidates: recipients.map((r) => ({
            email: r.email,
            name: r.name,
            firstName: r.name?.split(' ')[0],
            lastName: r.name?.split(' ').slice(1).join(' '),
            company: r.company,
            title: r.title,
          })),
          subject,
          html: body,
          variables: customVariables,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send email');
      }

      toast.success(
        isBulk
          ? `Successfully sent ${result.sent} emails`
          : 'Email sent successfully'
      );

      onSend?.(result);
      onClose();
    } catch (error) {
      console.error('Send error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to send email');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-3xl mx-4 bg-background border-2 border-border rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold">
                  {isBulk ? 'Send Bulk Email' : 'Compose Email'}
                </h2>
                {isBulk && (
                  <Badge variant="secondary">
                    {recipients.length} recipients
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPreview(!showPreview)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  {showPreview ? 'Edit' : 'Preview'}
                </Button>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Recipients */}
              <div className="space-y-2">
                <Label>To</Label>
                <div className="flex flex-wrap gap-2 p-3 bg-muted/50 rounded-lg min-h-[44px]">
                  {recipients.slice(0, 5).map((r) => (
                    <Badge key={r.id} variant="secondary">
                      {r.name} ({r.email})
                    </Badge>
                  ))}
                  {recipients.length > 5 && (
                    <Badge variant="outline">
                      +{recipients.length - 5} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Template Selection */}
              <div className="space-y-2">
                <Label>Template (optional)</Label>
                <Select value={selectedTemplate} onValueChange={handleTemplateSelect}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a template..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No template</SelectItem>
                    {Object.values(emailTemplates).map((template) => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Custom Variables */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label className="text-xs">Company Name</Label>
                  <Input
                    placeholder="Your company"
                    value={customVariables.companyName}
                    onChange={(e) =>
                      setCustomVariables({ ...customVariables, companyName: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Job Title</Label>
                  <Input
                    placeholder="Position title"
                    value={customVariables.jobTitle}
                    onChange={(e) =>
                      setCustomVariables({ ...customVariables, jobTitle: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Your Name</Label>
                  <Input
                    placeholder="Recruiter name"
                    value={customVariables.recruiterName}
                    onChange={(e) =>
                      setCustomVariables({ ...customVariables, recruiterName: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input
                  placeholder="Email subject..."
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Preview: {parseVariables(subject, recipients[0])}
                </p>
              </div>

              {/* Body */}
              {showPreview ? (
                <div className="space-y-2">
                  <Label>Preview</Label>
                  <Card className="p-4 bg-white">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: parseVariables(body, recipients[0]),
                      }}
                    />
                  </Card>
                </div>
              ) : (
                <div className="space-y-2">
                  <Label>Body</Label>
                  <Textarea
                    placeholder="Write your email..."
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    rows={12}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    Use {'{{firstName}}'}, {'{{lastName}}'}, {'{{company}}'}, {'{{title}}'} for personalization
                  </p>
                </div>
              )}

              {/* Info banner */}
              {isBulk && (
                <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-900 dark:text-blue-100">
                      Bulk Email Notice
                    </p>
                    <p className="text-blue-700 dark:text-blue-300">
                      Each recipient will receive a personalized email with their details automatically filled in.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-4 border-t border-border bg-muted/30">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <Paperclip className="w-4 h-4 mr-2" />
                  Attach
                </Button>
                <Button variant="outline" size="sm" disabled>
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Enhance
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button onClick={handleSend} disabled={isSending}>
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send {isBulk ? `to ${recipients.length}` : ''}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
