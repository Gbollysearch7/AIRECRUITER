'use client';

import React, { useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  FileText,
  Check,
  Loader2,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Candidate } from '@/lib/types/candidate';
import {
  exportCandidatesToCSV,
  exportCandidatesToPDF,
} from '@/lib/utils/export';

type ExportFormat = 'csv' | 'pdf';

interface ExportOptions {
  includeSkills: boolean;
  includeExperience: boolean;
  includeEducation: boolean;
  includePipelineInfo: boolean;
  includeDetails: boolean;
  includeSummary: boolean;
}

interface ExportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  candidates: Candidate[];
  title?: string;
}

export function ExportModal({
  open,
  onOpenChange,
  candidates,
  title = 'Candidate Export',
}: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);
  const [options, setOptions] = useState<ExportOptions>({
    includeSkills: true,
    includeExperience: true,
    includeEducation: true,
    includePipelineInfo: true,
    includeDetails: true,
    includeSummary: true,
  });

  const handleExport = async () => {
    setIsExporting(true);
    setExportComplete(false);

    try {
      // Small delay to show loading state
      await new Promise((resolve) => setTimeout(resolve, 500));

      const filename = `${title.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}`;

      if (format === 'csv') {
        exportCandidatesToCSV(candidates, `${filename}.csv`, {
          includeSkills: options.includeSkills,
          includeExperience: options.includeExperience,
          includeEducation: options.includeEducation,
          includePipelineInfo: options.includePipelineInfo,
        });
      } else {
        exportCandidatesToPDF(candidates, {
          title,
          includeDetails: options.includeDetails,
          includeSummary: options.includeSummary,
        });
      }

      setExportComplete(true);

      // Auto close after success
      setTimeout(() => {
        onOpenChange(false);
        setExportComplete(false);
      }, 1500);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const updateOption = (key: keyof ExportOptions, value: boolean) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5 text-primary" />
            Export Candidates
          </DialogTitle>
          <DialogDescription>
            Export {candidates.length} candidate{candidates.length !== 1 ? 's' : ''} to your preferred format.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Format Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Export Format</Label>
            <RadioGroup
              value={format}
              onValueChange={(value) => setFormat(value as ExportFormat)}
              className="grid grid-cols-2 gap-3"
            >
              <Label
                htmlFor="csv"
                className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  format === 'csv'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <RadioGroupItem value="csv" id="csv" className="sr-only" />
                <FileSpreadsheet className={`w-6 h-6 ${format === 'csv' ? 'text-primary' : 'text-muted-foreground'}`} />
                <div>
                  <p className="font-medium">CSV</p>
                  <p className="text-xs text-muted-foreground">Spreadsheet format</p>
                </div>
              </Label>

              <Label
                htmlFor="pdf"
                className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  format === 'pdf'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <RadioGroupItem value="pdf" id="pdf" className="sr-only" />
                <FileText className={`w-6 h-6 ${format === 'pdf' ? 'text-primary' : 'text-muted-foreground'}`} />
                <div>
                  <p className="font-medium">PDF</p>
                  <p className="text-xs text-muted-foreground">Print-ready profiles</p>
                </div>
              </Label>
            </RadioGroup>
          </div>

          {/* CSV Options */}
          {format === 'csv' && (
            <div className="space-y-3">
              <Label className="text-sm font-medium">Include in Export</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="skills"
                    checked={options.includeSkills}
                    onCheckedChange={(checked) => updateOption('includeSkills', checked as boolean)}
                  />
                  <Label htmlFor="skills" className="text-sm font-normal cursor-pointer">
                    Skills & Expertise
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="experience"
                    checked={options.includeExperience}
                    onCheckedChange={(checked) => updateOption('includeExperience', checked as boolean)}
                  />
                  <Label htmlFor="experience" className="text-sm font-normal cursor-pointer">
                    Work Experience
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="education"
                    checked={options.includeEducation}
                    onCheckedChange={(checked) => updateOption('includeEducation', checked as boolean)}
                  />
                  <Label htmlFor="education" className="text-sm font-normal cursor-pointer">
                    Education
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="pipeline"
                    checked={options.includePipelineInfo}
                    onCheckedChange={(checked) => updateOption('includePipelineInfo', checked as boolean)}
                  />
                  <Label htmlFor="pipeline" className="text-sm font-normal cursor-pointer">
                    Pipeline Status & Outreach Info
                  </Label>
                </div>
              </div>
            </div>
          )}

          {/* PDF Options */}
          {format === 'pdf' && (
            <div className="space-y-3">
              <Label className="text-sm font-medium">PDF Content</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="details"
                    checked={options.includeDetails}
                    onCheckedChange={(checked) => updateOption('includeDetails', checked as boolean)}
                  />
                  <Label htmlFor="details" className="text-sm font-normal cursor-pointer">
                    Full Profile Details (Experience & Education)
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="summary"
                    checked={options.includeSummary}
                    onCheckedChange={(checked) => updateOption('includeSummary', checked as boolean)}
                  />
                  <Label htmlFor="summary" className="text-sm font-normal cursor-pointer">
                    Export Summary Statistics
                  </Label>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isExporting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            disabled={isExporting || candidates.length === 0}
            className="min-w-[140px]"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Exporting...
              </>
            ) : exportComplete ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Exported!
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Export {format.toUpperCase()}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
