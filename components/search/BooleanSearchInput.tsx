'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  HelpCircle,
  Sparkles,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  parseBooleanQuery,
  booleanSearchHelp,
  BooleanSearchResult,
} from '@/lib/utils/booleanSearch';
import { cn } from '@/lib/utils';

interface BooleanSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  placeholder?: string;
  className?: string;
}

export function BooleanSearchInput({
  value,
  onChange,
  onSearch,
  placeholder = 'Search with boolean operators (AND, OR, NOT, "exact phrase")...',
  className,
}: BooleanSearchInputProps) {
  const [showHelp, setShowHelp] = useState(false);
  const [parseResult, setParseResult] = useState<BooleanSearchResult | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value.trim()) {
      const result = parseBooleanQuery(value);
      setParseResult(result);
    } else {
      setParseResult(null);
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
      setShowSuggestions(false);
    }
    if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const insertOperator = (operator: string) => {
    const input = inputRef.current;
    if (!input) return;

    const start = input.selectionStart || value.length;
    const end = input.selectionEnd || value.length;
    const before = value.slice(0, start);
    const after = value.slice(end);

    let insertion = '';
    switch (operator) {
      case 'AND':
      case 'OR':
      case 'NOT':
        insertion = ` ${operator} `;
        break;
      case '""':
        insertion = '""';
        break;
      case '()':
        insertion = '()';
        break;
      case '-':
        insertion = '-';
        break;
      default:
        insertion = operator;
    }

    const newValue = before + insertion + after;
    onChange(newValue);

    // Focus and set cursor position
    setTimeout(() => {
      input.focus();
      const cursorPos = operator === '""' || operator === '()'
        ? start + 1
        : start + insertion.length;
      input.setSelectionRange(cursorPos, cursorPos);
    }, 0);
  };

  const insertExample = (example: string) => {
    onChange(example);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div className={cn('relative', className)}>
      {/* Main Search Bar */}
      <div className="relative glass-morphism rounded-xl p-1">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-muted-foreground ml-3" />
          <Input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowSuggestions(true)}
            className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm sm:text-base"
          />

          {/* Query Status Indicator */}
          {value && parseResult && (
            <div className="flex items-center gap-1 mr-1">
              {parseResult.isValid ? (
                <CheckCircle2 className="w-4 h-4 text-green-500" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-500" />
              )}
            </div>
          )}

          {/* Clear Button */}
          {value && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onChange('')}
            >
              <X className="w-4 h-4" />
            </Button>
          )}

          {/* Help Button */}
          <Popover open={showHelp} onOpenChange={setShowHelp}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <HelpCircle className="w-4 h-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80">
              <BooleanSearchHelpContent />
            </PopoverContent>
          </Popover>

          {/* Search Button */}
          <Button
            onClick={onSearch}
            size="sm"
            className="bg-primary text-white hover:bg-primary/90"
          >
            <Sparkles className="w-3 h-3 sm:mr-1" />
            <span className="hidden sm:inline">Search</span>
          </Button>
        </div>
      </div>

      {/* Quick Operator Buttons */}
      <div className="flex items-center gap-2 mt-2 flex-wrap">
        <span className="text-xs text-muted-foreground">Quick insert:</span>
        {['AND', 'OR', 'NOT', '""', '()', '-'].map((op) => (
          <Button
            key={op}
            variant="outline"
            size="sm"
            className="h-6 px-2 text-xs"
            onClick={() => insertOperator(op)}
          >
            {op}
          </Button>
        ))}
      </div>

      {/* Parsed Query Preview */}
      <AnimatePresence>
        {parseResult && (parseResult.terms.length > 0 || parseResult.phrases.length > 0 || parseResult.excludedTerms.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-3 p-3 bg-muted/50 rounded-lg"
          >
            <div className="flex flex-wrap gap-2">
              {parseResult.terms.map((term, i) => (
                <Badge key={`term-${i}`} variant="secondary" className="text-xs">
                  {term}
                </Badge>
              ))}
              {parseResult.phrases.map((phrase, i) => (
                <Badge key={`phrase-${i}`} variant="default" className="text-xs bg-primary/80">
                  &quot;{phrase}&quot;
                </Badge>
              ))}
              {parseResult.excludedTerms.map((term, i) => (
                <Badge key={`excluded-${i}`} variant="destructive" className="text-xs">
                  -{term}
                </Badge>
              ))}
            </div>
            {!parseResult.isValid && parseResult.error && (
              <p className="text-xs text-red-500 mt-2">{parseResult.error}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && !value && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 z-50"
          >
            <div className="glass-morphism rounded-xl p-4 shadow-xl">
              <h4 className="text-sm font-semibold mb-3">Example searches</h4>
              <div className="space-y-2">
                {booleanSearchHelp.examples.map((example, i) => (
                  <button
                    key={i}
                    onClick={() => insertExample(example)}
                    className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-muted/50 transition-colors flex items-center gap-2 group"
                  >
                    <Search className="w-3 h-3 text-muted-foreground" />
                    <span className="font-mono text-xs">{example}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BooleanSearchHelpContent() {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold text-sm mb-2">Boolean Operators</h4>
        <div className="space-y-2">
          {booleanSearchHelp.operators.map((op, i) => (
            <div key={i} className="text-xs">
              <div className="flex items-center gap-2 mb-0.5">
                <Badge variant="outline" className="text-xs font-mono">
                  {op.operator}
                </Badge>
                <span className="text-muted-foreground">{op.description}</span>
              </div>
              <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
                {op.example}
              </code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-sm mb-2">Tips</h4>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Use quotes for exact phrase matching</li>
          <li>• Combine operators with parentheses</li>
          <li>• Operators are case-insensitive</li>
          <li>• Space between terms implies AND</li>
        </ul>
      </div>
    </div>
  );
}
