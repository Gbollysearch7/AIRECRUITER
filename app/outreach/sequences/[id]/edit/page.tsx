'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Plus,
  Save,
  Play,
  Trash2,
  Clock,
  Mail,
  Calendar,
  Settings,
  Sparkles,
  Copy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AppLayout } from '@/components/layout/AppLayout';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { mockEmailTemplates } from '@/lib/data/mockData';

interface SequenceStep {
  id: string;
  name: string;
  delayDays: number;
  delayHours: number;
  templateId?: string;
  subject: string;
  body: string;
  order: number;
}

export default function SequenceBuilderPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [sequenceName, setSequenceName] = useState('New Outreach Sequence');
  const [sequenceDescription, setSequenceDescription] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [steps, setSteps] = useState<SequenceStep[]>([
    {
      id: '1',
      name: 'Initial Outreach',
      delayDays: 0,
      delayHours: 0,
      subject: 'Exciting opportunity at {{companyName}}',
      body: 'Hi {{firstName}},\n\nI came across your profile...',
      order: 0,
    },
  ]);

  const templates = mockEmailTemplates;

  const addStep = () => {
    const newStep: SequenceStep = {
      id: Date.now().toString(),
      name: `Follow-up ${steps.length}`,
      delayDays: 3,
      delayHours: 0,
      subject: '',
      body: '',
      order: steps.length,
    };
    setSteps([...steps, newStep]);
  };

  const updateStep = (id: string, updates: Partial<SequenceStep>) => {
    setSteps(steps.map((step) => (step.id === id ? { ...step, ...updates } : step)));
  };

  const deleteStep = (id: string) => {
    setSteps(steps.filter((step) => step.id !== id));
  };

  const duplicateStep = (id: string) => {
    const stepToDuplicate = steps.find((s) => s.id === id);
    if (stepToDuplicate) {
      const newStep = {
        ...stepToDuplicate,
        id: Date.now().toString(),
        order: steps.length,
        name: `${stepToDuplicate.name} (Copy)`,
      };
      setSteps([...steps, newStep]);
    }
  };

  const applyTemplate = (stepId: string, templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      updateStep(stepId, {
        templateId,
        subject: template.subject,
        body: template.body,
      });
    }
  };

  const handleSave = () => {
    toast({
      title: 'Sequence saved',
      description: 'Your email sequence has been saved successfully',
    });
  };

  const handleActivate = () => {
    setIsActive(!isActive);
    toast({
      title: isActive ? 'Sequence paused' : 'Sequence activated',
      description: isActive
        ? 'The sequence has been paused'
        : 'The sequence is now active and ready to enroll candidates',
    });
  };

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => router.push('/outreach/sequences')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <Input
              value={sequenceName}
              onChange={(e) => setSequenceName(e.target.value)}
              className="text-2xl font-bold border-0 bg-transparent focus-visible:ring-0 px-0"
              placeholder="Sequence name..."
            />
            <Input
              value={sequenceDescription}
              onChange={(e) => setSequenceDescription(e.target.value)}
              className="text-sm text-muted-foreground border-0 bg-transparent focus-visible:ring-0 px-0 mt-1"
              placeholder="Add a description..."
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button
              onClick={handleActivate}
              className={isActive ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-primary hover:bg-primary/90'}
            >
              <Play className="w-4 h-4 mr-2" />
              {isActive ? 'Pause' : 'Activate'}
            </Button>
          </div>
        </div>

        {/* Settings Bar */}
        <Card className="p-4 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Sequence Settings</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={isActive} onCheckedChange={setIsActive} />
                <span className="text-sm text-muted-foreground">
                  {isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                <span>{steps.length} steps</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>
                  {steps.reduce((total, step) => total + step.delayDays, 0)} days total
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Timeline Visualization */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Sequence Timeline</h3>
          <div className="relative">
            <div className="flex items-center gap-4 overflow-x-auto pb-4">
              {steps.map((step, idx) => (
                <div key={step.id} className="flex items-center flex-shrink-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-semibold mb-2">
                      {idx + 1}
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-medium">{step.name}</div>
                      <div className="text-xs text-muted-foreground">
                        Day {steps.slice(0, idx + 1).reduce((sum, s) => sum + s.delayDays, 0)}
                      </div>
                    </div>
                  </div>
                  {idx < steps.length - 1 && (
                    <div className="w-16 h-0.5 bg-border mx-2 mt-[-40px]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sequence Steps */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Email Steps</h3>
            <Button onClick={addStep}>
              <Plus className="w-4 h-4 mr-2" />
              Add Step
            </Button>
          </div>

          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="p-6">
                {/* Step Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm">
                      {idx + 1}
                    </div>
                    <Input
                      value={step.name}
                      onChange={(e) => updateStep(step.id, { name: e.target.value })}
                      className="font-semibold"
                      placeholder="Step name..."
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => duplicateStep(step.id)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    {steps.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteStep(step.id)}
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    )}
                  </div>
                </div>

                {/* Timing */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Wait Time (Days)
                    </label>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <Input
                        type="number"
                        min="0"
                        value={step.delayDays}
                        onChange={(e) =>
                          updateStep(step.id, { delayDays: parseInt(e.target.value) || 0 })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Template (Optional)
                    </label>
                    <Select
                      value={step.templateId}
                      onValueChange={(value) => applyTemplate(step.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select template..." />
                      </SelectTrigger>
                      <SelectContent>
                        {templates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Subject */}
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block">Subject Line</label>
                  <Input
                    value={step.subject}
                    onChange={(e) => updateStep(step.id, { subject: e.target.value })}
                    placeholder="Email subject..."
                  />
                </div>

                {/* Body */}
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block">Email Body</label>
                  <Textarea
                    value={step.body}
                    onChange={(e) => updateStep(step.id, { body: e.target.value })}
                    rows={8}
                    placeholder="Email content..."
                  />
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI Improve
                      </Button>
                      <span className="text-xs text-muted-foreground">
                        Use: {'{{firstName}}, {{companyName}}, {{position}}'}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {step.body.length} characters
                    </span>
                  </div>
                </div>

                {/* Step Summary */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>
                        Sends on Day {steps.slice(0, idx + 1).reduce((sum, s) => sum + s.delayDays, 0)}
                      </span>
                    </div>
                    {step.templateId && (
                      <Badge variant="secondary" className="text-xs">
                        Using template
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-8 pt-8 border-t border-border">
          <Button variant="outline" onClick={() => router.push('/outreach/sequences')}>
            Cancel
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            <Button onClick={handleActivate} className="bg-primary hover:bg-primary/90">
              <Play className="w-4 h-4 mr-2" />
              {isActive ? 'Update & Keep Active' : 'Save & Activate'}
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
