'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  X,
  MapPin,
  Briefcase,
  GraduationCap,
  DollarSign,
  Calendar,
  Building2,
  Code,
  Target,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export interface SearchFilters {
  location?: string;
  locationRadius?: number;
  minExperience?: number;
  maxExperience?: number;
  skills?: string[];
  education?: string[];
  currentCompany?: string;
  previousCompanies?: string[];
  minSalary?: number;
  maxSalary?: number;
  availability?: 'immediate' | 'twoWeeks' | 'oneMonth' | 'passive';
  remotePreference?: 'onsite' | 'hybrid' | 'remote' | 'any';
  industries?: string[];
  jobTitles?: string[];
  openToRelocation?: boolean;
  hasLinkedIn?: boolean;
  hasGitHub?: boolean;
  hasPortfolio?: boolean;
  lastActiveWithin?: number;
}

interface AdvancedFiltersProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onApply: () => void;
  onReset: () => void;
}

const skillOptions = [
  'React',
  'TypeScript',
  'Node.js',
  'Python',
  'Java',
  'AWS',
  'Docker',
  'Kubernetes',
  'MongoDB',
  'PostgreSQL',
  'GraphQL',
  'REST API',
  'Machine Learning',
  'Data Science',
  'DevOps',
  'CI/CD',
];

const educationLevels = [
  "Bachelor's Degree",
  "Master's Degree",
  'PhD',
  'Bootcamp Graduate',
  'Self-taught',
  'Associate Degree',
];

const industries = [
  'Technology',
  'Finance',
  'Healthcare',
  'E-commerce',
  'Education',
  'Entertainment',
  'Gaming',
  'SaaS',
  'Consulting',
  'Retail',
];

export function AdvancedFilters({ filters, onFiltersChange, onApply, onReset }: AdvancedFiltersProps) {
  // Single source of truth for all filter state
  const [localFilters, setLocalFilters] = useState<SearchFilters>({
    ...filters,
    skills: filters.skills || [],
    minExperience: filters.minExperience || 0,
    maxExperience: filters.maxExperience || 20,
    minSalary: filters.minSalary || 0,
    maxSalary: filters.maxSalary || 300000,
  });

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleSkill = (skill: string) => {
    const currentSkills = localFilters.skills || [];
    const newSkills = currentSkills.includes(skill)
      ? currentSkills.filter((s) => s !== skill)
      : [...currentSkills, skill];
    updateFilter('skills', newSkills);
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onApply();
  };

  const handleReset = () => {
    const resetFilters: SearchFilters = {
      minExperience: 0,
      maxExperience: 20,
      minSalary: 0,
      maxSalary: 300000,
      skills: [],
      education: [],
      industries: [],
    };
    setLocalFilters(resetFilters);
    onReset();
  };

  const activeFiltersCount = Object.entries(localFilters).filter(([key, value]) => {
    if (value === undefined || value === null || value === '') return false;
    if (Array.isArray(value) && value.length === 0) return false;
    if (key === 'minExperience' && value === 0) return false;
    if (key === 'maxExperience' && value === 20) return false;
    if (key === 'minSalary' && value === 0) return false;
    if (key === 'maxSalary' && value === 300000) return false;
    return true;
  }).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5" />
          <h3 className="font-semibold text-lg">Advanced Filters</h3>
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {activeFiltersCount} active
            </Badge>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={handleReset}>
          <X className="w-4 h-4 mr-1" />
          Reset All
        </Button>
      </div>

      {/* Location */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Location</h4>
        </div>
        <div className="space-y-3">
          <div>
            <Label className="text-sm mb-2">City or Region</Label>
            <Input
              placeholder="e.g., San Francisco, CA"
              value={localFilters.location || ''}
              onChange={(e) => updateFilter('location', e.target.value)}
            />
          </div>
          <div>
            <Label className="text-sm mb-2">Radius: {localFilters.locationRadius || 50} miles</Label>
            <Slider
              value={[localFilters.locationRadius || 50]}
              onValueChange={(value) => updateFilter('locationRadius', value[0])}
              min={10}
              max={200}
              step={10}
              className="py-2"
            />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="relocation"
              checked={localFilters.openToRelocation || false}
              onCheckedChange={(checked) => updateFilter('openToRelocation', checked)}
            />
            <Label htmlFor="relocation" className="text-sm cursor-pointer">
              Open to relocation
            </Label>
          </div>
        </div>
      </Card>

      {/* Experience */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Briefcase className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Experience</h4>
        </div>
        <div className="space-y-3">
          <div>
            <Label className="text-sm mb-2">
              Years: {localFilters.minExperience || 0} - {localFilters.maxExperience || 20}+ years
            </Label>
            <Slider
              value={[localFilters.minExperience || 0, localFilters.maxExperience || 20]}
              onValueChange={(value) => {
                updateFilter('minExperience', value[0]);
                updateFilter('maxExperience', value[1]);
              }}
              min={0}
              max={20}
              step={1}
              className="py-2"
            />
          </div>
          <div>
            <Label className="text-sm mb-2">Job Titles</Label>
            <Input
              placeholder="e.g., Senior Engineer, Lead Developer"
              value={localFilters.jobTitles?.join(', ') || ''}
              onChange={(e) =>
                updateFilter(
                  'jobTitles',
                  e.target.value.split(',').map((t) => t.trim())
                )
              }
            />
          </div>
        </div>
      </Card>

      {/* Skills */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Code className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Skills</h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {skillOptions.map((skill) => (
            <Badge
              key={skill}
              variant={(localFilters.skills || []).includes(skill) ? 'default' : 'outline'}
              className={
                (localFilters.skills || []).includes(skill)
                  ? 'cursor-pointer bg-primary text-white'
                  : 'cursor-pointer hover:bg-muted'
              }
              onClick={() => toggleSkill(skill)}
            >
              {(localFilters.skills || []).includes(skill) && <CheckCircle2 className="w-3 h-3 mr-1" />}
              {skill}
            </Badge>
          ))}
        </div>
        <Input
          placeholder="Add custom skill..."
          className="mt-3"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.currentTarget.value) {
              toggleSkill(e.currentTarget.value);
              e.currentTarget.value = '';
            }
          }}
        />
      </Card>

      {/* Education */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <GraduationCap className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Education</h4>
        </div>
        <div className="space-y-2">
          {educationLevels.map((level) => (
            <div key={level} className="flex items-center gap-2">
              <Checkbox
                id={level}
                checked={localFilters.education?.includes(level) || false}
                onCheckedChange={(checked) => {
                  const currentEducation = localFilters.education || [];
                  const newEducation = checked
                    ? [...currentEducation, level]
                    : currentEducation.filter((e) => e !== level);
                  updateFilter('education', newEducation);
                }}
              />
              <Label htmlFor={level} className="text-sm cursor-pointer">
                {level}
              </Label>
            </div>
          ))}
        </div>
      </Card>

      {/* Salary */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <DollarSign className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Salary Range</h4>
        </div>
        <div className="space-y-3">
          <Label className="text-sm">
            ${Math.round((localFilters.minSalary || 0) / 1000)}k - ${Math.round((localFilters.maxSalary || 300000) / 1000)}k+ per year
          </Label>
          <Slider
            value={[(localFilters.minSalary || 0) / 1000, (localFilters.maxSalary || 300000) / 1000]}
            onValueChange={(value) => {
              updateFilter('minSalary', value[0] * 1000);
              updateFilter('maxSalary', value[1] * 1000);
            }}
            min={0}
            max={300}
            step={10}
            className="py-2"
          />
        </div>
      </Card>

      {/* Company */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Building2 className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Company</h4>
        </div>
        <div className="space-y-3">
          <div>
            <Label className="text-sm mb-2">Current Company</Label>
            <Input
              placeholder="e.g., Google, Microsoft"
              value={localFilters.currentCompany || ''}
              onChange={(e) => updateFilter('currentCompany', e.target.value)}
            />
          </div>
          <div>
            <Label className="text-sm mb-2">Industries</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {industries.map((industry) => (
                <Badge
                  key={industry}
                  variant={localFilters.industries?.includes(industry) ? 'default' : 'outline'}
                  className={
                    localFilters.industries?.includes(industry)
                      ? 'cursor-pointer bg-primary text-white'
                      : 'cursor-pointer hover:bg-muted'
                  }
                  onClick={() => {
                    const currentIndustries = localFilters.industries || [];
                    const newIndustries = currentIndustries.includes(industry)
                      ? currentIndustries.filter((i) => i !== industry)
                      : [...currentIndustries, industry];
                    updateFilter('industries', newIndustries);
                  }}
                >
                  {industry}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Work Preference */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Work Preference</h4>
        </div>
        <div className="space-y-3">
          <div>
            <Label className="text-sm mb-2">Remote Preference</Label>
            <Select
              value={localFilters.remotePreference || 'any'}
              onValueChange={(value: any) => updateFilter('remotePreference', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="onsite">On-site</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
                <SelectItem value="remote">Remote</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm mb-2">Availability</Label>
            <Select
              value={localFilters.availability}
              onValueChange={(value: any) => updateFilter('availability', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate</SelectItem>
                <SelectItem value="twoWeeks">Within 2 weeks</SelectItem>
                <SelectItem value="oneMonth">Within 1 month</SelectItem>
                <SelectItem value="passive">Passively looking</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Online Presence */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Online Presence</h4>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Checkbox
              id="linkedin"
              checked={localFilters.hasLinkedIn || false}
              onCheckedChange={(checked) => updateFilter('hasLinkedIn', checked)}
            />
            <Label htmlFor="linkedin" className="text-sm cursor-pointer">
              Has LinkedIn profile
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="github"
              checked={localFilters.hasGitHub || false}
              onCheckedChange={(checked) => updateFilter('hasGitHub', checked)}
            />
            <Label htmlFor="github" className="text-sm cursor-pointer">
              Has GitHub profile
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="portfolio"
              checked={localFilters.hasPortfolio || false}
              onCheckedChange={(checked) => updateFilter('hasPortfolio', checked)}
            />
            <Label htmlFor="portfolio" className="text-sm cursor-pointer">
              Has portfolio website
            </Label>
          </div>
        </div>
      </Card>

      {/* Activity */}
      <Card className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-4 h-4 text-primary" />
          <h4 className="font-medium">Recent Activity</h4>
        </div>
        <div>
          <Label className="text-sm mb-2">Last active within</Label>
          <Select
            value={localFilters.lastActiveWithin?.toString()}
            onValueChange={(value) => updateFilter('lastActiveWithin', parseInt(value))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="180">Last 6 months</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-4 border-t">
        <Button variant="outline" onClick={handleReset} className="flex-1">
          Reset Filters
        </Button>
        <Button onClick={handleApply} className="flex-1 bg-primary text-white">
          Apply Filters ({activeFiltersCount})
        </Button>
      </div>
    </div>
  );
}
