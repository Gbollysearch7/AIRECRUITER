export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          company: string | null;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          company?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          company?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      candidates: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          email: string | null;
          title: string | null;
          company: string | null;
          location: string | null;
          linkedin: string | null;
          github: string | null;
          avatar: string | null;
          summary: string | null;
          skills: Json;
          experience: Json;
          education: Json;
          match_score: number;
          source: string;
          tags: string[];
          stage: string;
          notes: string | null;
          last_contacted: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name: string;
          email?: string | null;
          title?: string | null;
          company?: string | null;
          location?: string | null;
          linkedin?: string | null;
          github?: string | null;
          avatar?: string | null;
          summary?: string | null;
          skills?: Json;
          experience?: Json;
          education?: Json;
          match_score?: number;
          source?: string;
          tags?: string[];
          stage?: string;
          notes?: string | null;
          last_contacted?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          email?: string | null;
          title?: string | null;
          company?: string | null;
          location?: string | null;
          linkedin?: string | null;
          github?: string | null;
          avatar?: string | null;
          summary?: string | null;
          skills?: Json;
          experience?: Json;
          education?: Json;
          match_score?: number;
          source?: string;
          tags?: string[];
          stage?: string;
          notes?: string | null;
          last_contacted?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      lists: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          description: string | null;
          color: string;
          icon: string;
          is_smart: boolean;
          smart_filters: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name: string;
          description?: string | null;
          color?: string;
          icon?: string;
          is_smart?: boolean;
          smart_filters?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          description?: string | null;
          color?: string;
          icon?: string;
          is_smart?: boolean;
          smart_filters?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      list_members: {
        Row: {
          id: string;
          list_id: string | null;
          candidate_id: string | null;
          added_at: string;
        };
        Insert: {
          id?: string;
          list_id?: string | null;
          candidate_id?: string | null;
          added_at?: string;
        };
        Update: {
          id?: string;
          list_id?: string | null;
          candidate_id?: string | null;
          added_at?: string;
        };
      };
      sequences: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          description: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      sequence_steps: {
        Row: {
          id: string;
          sequence_id: string | null;
          step_order: number;
          step_type: string;
          subject: string | null;
          content: string | null;
          delay_days: number;
          delay_hours: number;
          condition_type: string | null;
          condition_value: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          sequence_id?: string | null;
          step_order: number;
          step_type: string;
          subject?: string | null;
          content?: string | null;
          delay_days?: number;
          delay_hours?: number;
          condition_type?: string | null;
          condition_value?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          sequence_id?: string | null;
          step_order?: number;
          step_type?: string;
          subject?: string | null;
          content?: string | null;
          delay_days?: number;
          delay_hours?: number;
          condition_type?: string | null;
          condition_value?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      sequence_enrollments: {
        Row: {
          id: string;
          sequence_id: string | null;
          candidate_id: string | null;
          status: string;
          current_step: number;
          enrolled_at: string;
          completed_at: string | null;
          last_action_at: string | null;
        };
        Insert: {
          id?: string;
          sequence_id?: string | null;
          candidate_id?: string | null;
          status?: string;
          current_step?: number;
          enrolled_at?: string;
          completed_at?: string | null;
          last_action_at?: string | null;
        };
        Update: {
          id?: string;
          sequence_id?: string | null;
          candidate_id?: string | null;
          status?: string;
          current_step?: number;
          enrolled_at?: string;
          completed_at?: string | null;
          last_action_at?: string | null;
        };
      };
      email_templates: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          subject: string;
          content: string;
          category: string;
          variables: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name: string;
          subject: string;
          content: string;
          category?: string;
          variables?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          subject?: string;
          content?: string;
          category?: string;
          variables?: string[];
          created_at?: string;
          updated_at?: string;
        };
      };
      saved_searches: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          query: string;
          filters: Json | null;
          results_count: number;
          last_run: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name: string;
          query: string;
          filters?: Json | null;
          results_count?: number;
          last_run?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          query?: string;
          filters?: Json | null;
          results_count?: number;
          last_run?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      activities: {
        Row: {
          id: string;
          user_id: string | null;
          candidate_id: string | null;
          activity_type: string;
          title: string;
          description: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          candidate_id?: string | null;
          activity_type: string;
          title: string;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          candidate_id?: string | null;
          activity_type?: string;
          title?: string;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
      };
      pipeline_stages: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          color: string;
          stage_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          name: string;
          color?: string;
          stage_order: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          name?: string;
          color?: string;
          stage_order?: number;
          created_at?: string;
        };
      };
      candidate_comments: {
        Row: {
          id: string;
          candidate_id: string | null;
          user_id: string | null;
          content: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          candidate_id?: string | null;
          user_id?: string | null;
          content: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          candidate_id?: string | null;
          user_id?: string | null;
          content?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
