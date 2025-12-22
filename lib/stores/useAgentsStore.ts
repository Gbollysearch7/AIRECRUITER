import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Agent {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'stopped';
  query: string;
  profilesFound: number;
  lastRun: Date | null;
  nextRun: Date | null;
  frequency: 'hourly' | 'daily' | 'weekly';
  createdAt: Date;
  updatedAt: Date;
}

interface AgentsState {
  agents: Agent[];

  // CRUD
  createAgent: (agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt' | 'profilesFound' | 'lastRun' | 'nextRun'>) => string;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  deleteAgent: (id: string) => void;

  // Status
  pauseAgent: (id: string) => void;
  resumeAgent: (id: string) => void;
  stopAgent: (id: string) => void;

  // Queries
  getAgentById: (id: string) => Agent | undefined;
  getActiveAgents: () => Agent[];
}

const generateId = () => `agent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

const calculateNextRun = (frequency: 'hourly' | 'daily' | 'weekly'): Date => {
  const now = new Date();
  switch (frequency) {
    case 'hourly':
      return new Date(now.getTime() + 60 * 60 * 1000);
    case 'daily':
      return new Date(now.getTime() + 24 * 60 * 60 * 1000);
    case 'weekly':
      return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  }
};

export const useAgentsStore = create<AgentsState>()(
  persist(
    (set, get) => ({
      agents: [],

      createAgent: (agentData) => {
        const id = generateId();
        const now = new Date();
        const newAgent: Agent = {
          ...agentData,
          id,
          createdAt: now,
          updatedAt: now,
          profilesFound: 0,
          lastRun: null,
          nextRun: agentData.status === 'active' ? calculateNextRun(agentData.frequency) : null,
        };
        set((state) => ({
          agents: [...state.agents, newAgent],
        }));
        return id;
      },

      updateAgent: (id, updates) => {
        set((state) => ({
          agents: state.agents.map((agent) =>
            agent.id === id
              ? { ...agent, ...updates, updatedAt: new Date() }
              : agent
          ),
        }));
      },

      deleteAgent: (id) => {
        set((state) => ({
          agents: state.agents.filter((agent) => agent.id !== id),
        }));
      },

      pauseAgent: (id) => {
        set((state) => ({
          agents: state.agents.map((agent) =>
            agent.id === id
              ? { ...agent, status: 'paused', nextRun: null, updatedAt: new Date() }
              : agent
          ),
        }));
      },

      resumeAgent: (id) => {
        const agent = get().agents.find((a) => a.id === id);
        if (!agent) return;

        set((state) => ({
          agents: state.agents.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status: 'active',
                  nextRun: calculateNextRun(a.frequency),
                  updatedAt: new Date(),
                }
              : a
          ),
        }));
      },

      stopAgent: (id) => {
        set((state) => ({
          agents: state.agents.map((agent) =>
            agent.id === id
              ? { ...agent, status: 'stopped', nextRun: null, updatedAt: new Date() }
              : agent
          ),
        }));
      },

      getAgentById: (id) => {
        return get().agents.find((agent) => agent.id === id);
      },

      getActiveAgents: () => {
        return get().agents.filter((agent) => agent.status === 'active');
      },
    }),
    {
      name: 'talist-agents',
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);

          // Restore Date objects
          if (data.state?.agents) {
            data.state.agents = data.state.agents.map((agent: Agent) => ({
              ...agent,
              createdAt: new Date(agent.createdAt),
              updatedAt: new Date(agent.updatedAt),
              lastRun: agent.lastRun ? new Date(agent.lastRun) : null,
              nextRun: agent.nextRun ? new Date(agent.nextRun) : null,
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
