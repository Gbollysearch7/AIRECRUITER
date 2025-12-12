'use client';

/**
 * Boolean Search Parser and Utilities
 * Supports: AND, OR, NOT, quotes for exact phrases, parentheses for grouping
 */

export interface ParsedQuery {
  type: 'AND' | 'OR' | 'NOT' | 'TERM' | 'PHRASE' | 'GROUP';
  value?: string;
  children?: ParsedQuery[];
  negated?: boolean;
}

export interface BooleanSearchResult {
  original: string;
  parsed: ParsedQuery | null;
  terms: string[];
  phrases: string[];
  excludedTerms: string[];
  isValid: boolean;
  error?: string;
}

// Tokenize the search query
function tokenize(query: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let inQuotes = false;
  let i = 0;

  while (i < query.length) {
    const char = query[i];

    if (char === '"') {
      if (inQuotes) {
        // End of quoted phrase
        tokens.push(`"${current}"`);
        current = '';
        inQuotes = false;
      } else {
        // Start of quoted phrase
        if (current.trim()) {
          tokens.push(current.trim());
        }
        current = '';
        inQuotes = true;
      }
      i++;
      continue;
    }

    if (inQuotes) {
      current += char;
      i++;
      continue;
    }

    if (char === '(' || char === ')') {
      if (current.trim()) {
        tokens.push(current.trim());
      }
      tokens.push(char);
      current = '';
      i++;
      continue;
    }

    if (char === ' ') {
      if (current.trim()) {
        tokens.push(current.trim());
      }
      current = '';
      i++;
      continue;
    }

    current += char;
    i++;
  }

  if (current.trim()) {
    tokens.push(current.trim());
  }

  return tokens;
}

// Parse tokens into AST
function parseTokens(tokens: string[]): ParsedQuery | null {
  if (tokens.length === 0) return null;

  let pos = 0;

  function parseExpression(): ParsedQuery | null {
    let left = parseTerm();
    if (!left) return null;

    while (pos < tokens.length) {
      const operator = tokens[pos]?.toUpperCase();

      if (operator === 'AND' || operator === '&&') {
        pos++;
        const right = parseTerm();
        if (right) {
          left = {
            type: 'AND',
            children: [left, right],
          };
        }
      } else if (operator === 'OR' || operator === '||') {
        pos++;
        const right = parseTerm();
        if (right) {
          left = {
            type: 'OR',
            children: [left, right],
          };
        }
      } else if (operator === ')') {
        break;
      } else {
        // Implicit AND
        const right = parseTerm();
        if (right) {
          left = {
            type: 'AND',
            children: [left, right],
          };
        } else {
          break;
        }
      }
    }

    return left;
  }

  function parseTerm(): ParsedQuery | null {
    if (pos >= tokens.length) return null;

    const token = tokens[pos];

    // Handle NOT operator
    if (token.toUpperCase() === 'NOT' || token === '-' || token === '!') {
      pos++;
      const term = parseTerm();
      if (term) {
        return {
          type: 'NOT',
          children: [term],
          negated: true,
        };
      }
      return null;
    }

    // Handle negation with dash prefix
    if (token.startsWith('-') && token.length > 1) {
      pos++;
      return {
        type: 'NOT',
        children: [
          {
            type: 'TERM',
            value: token.slice(1),
          },
        ],
        negated: true,
      };
    }

    // Handle parentheses (grouping)
    if (token === '(') {
      pos++;
      const group = parseExpression();
      if (tokens[pos] === ')') {
        pos++;
      }
      return group
        ? {
            type: 'GROUP',
            children: [group],
          }
        : null;
    }

    // Handle quoted phrase
    if (token.startsWith('"') && token.endsWith('"')) {
      pos++;
      return {
        type: 'PHRASE',
        value: token.slice(1, -1),
      };
    }

    // Skip operators
    if (['AND', 'OR', '&&', '||', ')'].includes(token.toUpperCase())) {
      return null;
    }

    // Regular term
    pos++;
    return {
      type: 'TERM',
      value: token,
    };
  }

  return parseExpression();
}

// Extract all terms, phrases, and excluded terms from parsed query
function extractComponents(parsed: ParsedQuery | null): {
  terms: string[];
  phrases: string[];
  excludedTerms: string[];
} {
  const terms: string[] = [];
  const phrases: string[] = [];
  const excludedTerms: string[] = [];

  function traverse(node: ParsedQuery | null, isNegated: boolean = false) {
    if (!node) return;

    if (node.type === 'TERM' && node.value) {
      if (isNegated || node.negated) {
        excludedTerms.push(node.value.toLowerCase());
      } else {
        terms.push(node.value.toLowerCase());
      }
    } else if (node.type === 'PHRASE' && node.value) {
      if (isNegated || node.negated) {
        excludedTerms.push(node.value.toLowerCase());
      } else {
        phrases.push(node.value.toLowerCase());
      }
    } else if (node.type === 'NOT' && node.children) {
      node.children.forEach((child) => traverse(child, true));
    } else if (node.children) {
      node.children.forEach((child) => traverse(child, isNegated));
    }
  }

  traverse(parsed);

  return {
    terms: [...new Set(terms)],
    phrases: [...new Set(phrases)],
    excludedTerms: [...new Set(excludedTerms)],
  };
}

/**
 * Parse a boolean search query
 */
export function parseBooleanQuery(query: string): BooleanSearchResult {
  try {
    const trimmed = query.trim();
    if (!trimmed) {
      return {
        original: query,
        parsed: null,
        terms: [],
        phrases: [],
        excludedTerms: [],
        isValid: true,
      };
    }

    const tokens = tokenize(trimmed);
    const parsed = parseTokens(tokens);
    const { terms, phrases, excludedTerms } = extractComponents(parsed);

    return {
      original: query,
      parsed,
      terms,
      phrases,
      excludedTerms,
      isValid: true,
    };
  } catch (error) {
    return {
      original: query,
      parsed: null,
      terms: [],
      phrases: [],
      excludedTerms: [],
      isValid: false,
      error: error instanceof Error ? error.message : 'Failed to parse query',
    };
  }
}

/**
 * Check if a text matches the boolean query
 */
export function matchesBooleanQuery(
  text: string,
  parsed: ParsedQuery | null
): boolean {
  if (!parsed) return true;

  const lowerText = text.toLowerCase();

  function evaluate(node: ParsedQuery): boolean {
    switch (node.type) {
      case 'TERM':
        return node.value ? lowerText.includes(node.value.toLowerCase()) : false;

      case 'PHRASE':
        return node.value ? lowerText.includes(node.value.toLowerCase()) : false;

      case 'AND':
        return node.children
          ? node.children.every((child) => evaluate(child))
          : false;

      case 'OR':
        return node.children
          ? node.children.some((child) => evaluate(child))
          : false;

      case 'NOT':
        return node.children ? !evaluate(node.children[0]) : true;

      case 'GROUP':
        return node.children ? evaluate(node.children[0]) : true;

      default:
        return false;
    }
  }

  return evaluate(parsed);
}

/**
 * Convert parsed query back to a readable string
 */
export function queryToString(parsed: ParsedQuery | null): string {
  if (!parsed) return '';

  function stringify(node: ParsedQuery): string {
    switch (node.type) {
      case 'TERM':
        return node.value || '';

      case 'PHRASE':
        return `"${node.value || ''}"`;

      case 'AND':
        return node.children
          ? node.children.map(stringify).join(' AND ')
          : '';

      case 'OR':
        return node.children
          ? `(${node.children.map(stringify).join(' OR ')})`
          : '';

      case 'NOT':
        return node.children ? `NOT ${stringify(node.children[0])}` : '';

      case 'GROUP':
        return node.children ? `(${stringify(node.children[0])})` : '';

      default:
        return '';
    }
  }

  return stringify(parsed);
}

/**
 * Highlight matching terms in text
 */
export function highlightMatches(
  text: string,
  terms: string[],
  phrases: string[]
): string {
  let result = text;

  // Highlight phrases first (they're more specific)
  phrases.forEach((phrase) => {
    const regex = new RegExp(`(${escapeRegex(phrase)})`, 'gi');
    result = result.replace(regex, '<mark>$1</mark>');
  });

  // Then highlight individual terms
  terms.forEach((term) => {
    const regex = new RegExp(`(${escapeRegex(term)})`, 'gi');
    result = result.replace(regex, '<mark>$1</mark>');
  });

  return result;
}

function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Suggestions for boolean search operators
 */
export const booleanSearchHelp = {
  operators: [
    { operator: 'AND', example: 'react AND typescript', description: 'Both terms must match' },
    { operator: 'OR', example: 'react OR vue', description: 'Either term can match' },
    { operator: 'NOT', example: 'javascript NOT jquery', description: 'Exclude results with term' },
    { operator: '""', example: '"senior engineer"', description: 'Exact phrase match' },
    { operator: '-', example: '-manager', description: 'Exclude term (shorthand for NOT)' },
    { operator: '()', example: '(react OR vue) AND senior', description: 'Group expressions' },
  ],
  examples: [
    'React AND TypeScript',
    '"Senior Software Engineer" AND (Google OR Meta OR Apple)',
    'Python NOT Django',
    '"Machine Learning" OR "Deep Learning"',
    'frontend AND (react OR vue OR angular) NOT junior',
  ],
};
