import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  EmailTemplate,
  TemplateCategory,
  TemplateVariable,
  COMMON_VARIABLES,
} from '@/lib/types/outreach';

interface TemplatesState {
  templates: EmailTemplate[];

  // CRUD
  createTemplate: (template: Omit<EmailTemplate, 'id' | 'createdAt' | 'updatedAt' | 'usageCount' | 'openRate' | 'responseRate'>) => string;
  updateTemplate: (id: string, updates: Partial<EmailTemplate>) => void;
  deleteTemplate: (id: string) => void;
  duplicateTemplate: (id: string) => string;

  // Usage tracking
  incrementUsage: (id: string) => void;
  updateStats: (id: string, stats: { openRate?: number; responseRate?: number }) => void;

  // Queries
  getTemplateById: (id: string) => EmailTemplate | undefined;
  getTemplatesByCategory: (category: TemplateCategory) => EmailTemplate[];
  searchTemplates: (query: string) => EmailTemplate[];
}

const generateId = () => `tpl_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Helper to extract variables from template body and subject
const extractVariables = (text: string): TemplateVariable[] => {
  const regex = /\{\{(\w+)\}\}/g;
  const matches = text.matchAll(regex);
  const keys = new Set<string>();

  for (const match of matches) {
    keys.add(match[1]);
  }

  return Array.from(keys).map((key) => {
    const commonVar = COMMON_VARIABLES.find((v) => v.key === key);
    return commonVar || { key, label: key, required: false };
  });
};

export const useTemplatesStore = create<TemplatesState>()(
  persist(
    (set, get) => ({
      templates: [],

      createTemplate: (templateData) => {
        const id = generateId();
        const now = new Date();

        // Extract variables from subject and body
        const variables = extractVariables(
          `${templateData.subject} ${templateData.body}`
        );

        const newTemplate: EmailTemplate = {
          ...templateData,
          id,
          createdAt: now,
          updatedAt: now,
          usageCount: 0,
          openRate: 0,
          responseRate: 0,
          variables,
        };

        set((state) => ({
          templates: [...state.templates, newTemplate],
        }));

        return id;
      },

      updateTemplate: (id, updates) => {
        set((state) => ({
          templates: state.templates.map((template) => {
            if (template.id !== id) return template;

            // Re-extract variables if subject or body changed
            let variables = template.variables;
            if (updates.subject || updates.body) {
              variables = extractVariables(
                `${updates.subject || template.subject} ${updates.body || template.body}`
              );
            }

            return {
              ...template,
              ...updates,
              variables,
              updatedAt: new Date(),
            };
          }),
        }));
      },

      deleteTemplate: (id) => {
        set((state) => ({
          templates: state.templates.filter((t) => t.id !== id),
        }));
      },

      duplicateTemplate: (id) => {
        const original = get().templates.find((t) => t.id === id);
        if (!original) return '';

        const newId = generateId();
        const now = new Date();

        const duplicated: EmailTemplate = {
          ...original,
          id: newId,
          name: `${original.name} (Copy)`,
          createdAt: now,
          updatedAt: now,
          usageCount: 0,
          openRate: 0,
          responseRate: 0,
        };

        set((state) => ({
          templates: [...state.templates, duplicated],
        }));

        return newId;
      },

      incrementUsage: (id) => {
        set((state) => ({
          templates: state.templates.map((t) =>
            t.id === id ? { ...t, usageCount: t.usageCount + 1 } : t
          ),
        }));
      },

      updateStats: (id, stats) => {
        set((state) => ({
          templates: state.templates.map((t) =>
            t.id === id ? { ...t, ...stats } : t
          ),
        }));
      },

      getTemplateById: (id) => {
        return get().templates.find((t) => t.id === id);
      },

      getTemplatesByCategory: (category) => {
        return get().templates.filter((t) => t.category === category);
      },

      searchTemplates: (query) => {
        const lowerQuery = query.toLowerCase();
        return get().templates.filter(
          (t) =>
            t.name.toLowerCase().includes(lowerQuery) ||
            t.subject.toLowerCase().includes(lowerQuery) ||
            t.body.toLowerCase().includes(lowerQuery)
        );
      },
    }),
    {
      name: 'talist-templates',
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);

          // Restore Date objects
          if (data.state?.templates) {
            data.state.templates = data.state.templates.map((t: EmailTemplate) => ({
              ...t,
              createdAt: new Date(t.createdAt),
              updatedAt: new Date(t.updatedAt),
            }));
          }

          return data;
        },
        setItem: (name, value) => {
          localStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: (name) => {
          localStorage.removeItem(name);
        },
      },
    }
  )
);
