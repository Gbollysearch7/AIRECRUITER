import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Campaign, CampaignStatus } from '@/lib/types/outreach';

interface CampaignsState {
  campaigns: Campaign[];

  // CRUD
  createCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt' | 'analytics'>) => string;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;

  // Status
  launchCampaign: (id: string) => void;
  pauseCampaign: (id: string) => void;
  resumeCampaign: (id: string) => void;
  completeCampaign: (id: string) => void;

  // Queries
  getCampaignById: (id: string) => Campaign | undefined;
  getActiveCampaigns: () => Campaign[];
}

const generateId = () => `camp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useCampaignsStore = create<CampaignsState>()(
  persist(
    (set, get) => ({
      campaigns: [],

      createCampaign: (campaignData) => {
        const id = generateId();
        const now = new Date();
        const newCampaign: Campaign = {
          ...campaignData,
          id,
          createdAt: now,
          updatedAt: now,
          analytics: {
            total: 0,
            sent: 0,
            opened: 0,
            clicked: 0,
            replied: 0,
            bounced: 0,
            unsubscribed: 0,
          },
        };
        set((state) => ({
          campaigns: [...state.campaigns, newCampaign],
        }));
        return id;
      },

      updateCampaign: (id, updates) => {
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === id
              ? { ...campaign, ...updates, updatedAt: new Date() }
              : campaign
          ),
        }));
      },

      deleteCampaign: (id) => {
        set((state) => ({
          campaigns: state.campaigns.filter((campaign) => campaign.id !== id),
        }));
      },

      launchCampaign: (id) => {
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === id
              ? { ...campaign, status: CampaignStatus.ACTIVE, updatedAt: new Date() }
              : campaign
          ),
        }));
      },

      pauseCampaign: (id) => {
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === id
              ? { ...campaign, status: CampaignStatus.PAUSED, updatedAt: new Date() }
              : campaign
          ),
        }));
      },

      resumeCampaign: (id) => {
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === id
              ? { ...campaign, status: CampaignStatus.ACTIVE, updatedAt: new Date() }
              : campaign
          ),
        }));
      },

      completeCampaign: (id) => {
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === id
              ? { ...campaign, status: CampaignStatus.COMPLETED, updatedAt: new Date() }
              : campaign
          ),
        }));
      },

      getCampaignById: (id) => {
        return get().campaigns.find((campaign) => campaign.id === id);
      },

      getActiveCampaigns: () => {
        return get().campaigns.filter((campaign) => campaign.status === CampaignStatus.ACTIVE);
      },
    }),
    {
      name: 'talist-campaigns',
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);

          // Restore Date objects
          if (data.state?.campaigns) {
            data.state.campaigns = data.state.campaigns.map((campaign: Campaign) => ({
              ...campaign,
              createdAt: new Date(campaign.createdAt),
              updatedAt: new Date(campaign.updatedAt),
              scheduledAt: campaign.scheduledAt ? new Date(campaign.scheduledAt) : undefined,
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
