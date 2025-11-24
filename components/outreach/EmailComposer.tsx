'use client';

import { useState } from 'react';
import {
  X,
  Send,
  Paperclip,
  Sparkles,
  Eye,
  Clock,
  AtSign,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { mockEmailTemplates } from '@/lib/data/mockData';
import { useToast } from '@/hooks/use-toast';

interface EmailComposerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  recipientEmail?: string;
  recipientName?: string;
  onSend?: (data: EmailData) => void;
}

interface EmailData {
  to: string;
  subject: string;
  body: string;
  template?: string;
}

export function EmailComposer({
  open,
  onOpenChange,
  recipientEmail = '',
  recipientName = '',
  onSend,
}: EmailComposerProps) {
  const { toast } = useToast();
  const [to, setTo] = useState(recipientEmail);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const templates = mockEmailTemplates;

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      setSelectedTemplate(templateId);
      setSubject(template.subject);
      setBody(template.body);

      // Replace variables with recipient data
      let processedBody = template.body;
      if (recipientName) {
        const firstName = recipientName.split(' ')[0];
        processedBody = processedBody.replace(/\{\{firstName\}\}/g, firstName);
        processedBody = processedBody.replace(/\{\{candidateName\}\}/g, recipientName);
      }
      processedBody = processedBody.replace(/\{\{companyName\}\}/g, 'Your Company');
      processedBody = processedBody.replace(/\{\{position\}\}/g, 'the position');

      setBody(processedBody);
    }
  };

  const handleSend = () => {
    if (!to || !subject || !body) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in all required fields',
        variant: 'destructive',
      });
      return;
    }

    const emailData: EmailData = {
      to,
      subject,
      body,
      template: selectedTemplate || undefined,
    };

    if (onSend) {
      onSend(emailData);
    }

    toast({
      title: 'Email sent!',
      description: `Email sent to ${to}`,
    });

    // Reset form
    setTo('');
    setSubject('');
    setBody('');
    setSelectedTemplate(null);
    onOpenChange(false);
  };

  const handleSchedule = () => {
    toast({
      title: 'Email scheduled',
      description: 'Email will be sent at the scheduled time',
    });
    onOpenChange(false);
  };

  const insertVariable = (variable: string) => {
    setBody((prev) => prev + `{{${variable}}}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>Compose Email</DialogTitle>
              <DialogDescription>
                Send a personalized email to your candidate
              </DialogDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreview(!showPreview)}
              >
                <Eye className="w-4 h-4 mr-2" />
                {showPreview ? 'Edit' : 'Preview'}
              </Button>
            </div>
          </div>
        </DialogHeader>

        {!showPreview ? (
          <div className="space-y-4 py-4">
            {/* Template Selector */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Use Template (Optional)
              </label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    {selectedTemplate
                      ? templates.find((t) => t.id === selectedTemplate)?.name
                      : 'Select a template...'}
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full" align="start">
                  <DropdownMenuItem onClick={() => setSelectedTemplate(null)}>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Start from scratch
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {templates.map((template) => (
                    <DropdownMenuItem
                      key={template.id}
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      {template.name}
                      <Badge variant="secondary" className="ml-2 text-xs">
                        {template.openRate}% open
                      </Badge>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* To Field */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                To <span className="text-red-500">*</span>
              </label>
              <Input
                type="email"
                placeholder="candidate@email.com"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>

            {/* Subject Field */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Subject <span className="text-red-500">*</span>
              </label>
              <Input
                placeholder="Subject line..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            {/* Variable Inserter */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Insert Variables
              </label>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => insertVariable('firstName')}
                >
                  <AtSign className="w-3 h-3 mr-1" />
                  First Name
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => insertVariable('candidateName')}
                >
                  <AtSign className="w-3 h-3 mr-1" />
                  Full Name
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => insertVariable('companyName')}
                >
                  <AtSign className="w-3 h-3 mr-1" />
                  Company
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => insertVariable('position')}
                >
                  <AtSign className="w-3 h-3 mr-1" />
                  Position
                </Button>
              </div>
            </div>

            {/* Body Field */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Message <span className="text-red-500">*</span>
              </label>
              <Textarea
                placeholder="Write your message..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={12}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">
                {body.length} characters
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Paperclip className="w-4 h-4 mr-2" />
                  Attach
                </Button>
                <Button variant="outline" size="sm">
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Improve
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
                <Button variant="outline" onClick={handleSchedule}>
                  <Clock className="w-4 h-4 mr-2" />
                  Schedule
                </Button>
                <Button
                  onClick={handleSend}
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Now
                </Button>
              </div>
            </div>
          </div>
        ) : (
          /* Preview Mode */
          <div className="space-y-4 py-4">
            <div className="p-6 bg-muted/30 rounded-lg border border-border">
              <div className="mb-4 pb-4 border-b border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">To:</span>
                  <span className="text-sm">{to}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Subject:</span>
                  <span className="text-sm font-semibold">{subject}</span>
                </div>
              </div>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <div className="whitespace-pre-wrap text-sm">{body}</div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowPreview(false)}>
                Back to Edit
              </Button>
              <Button
                onClick={handleSend}
                className="bg-primary text-white hover:bg-primary/90"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Now
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
