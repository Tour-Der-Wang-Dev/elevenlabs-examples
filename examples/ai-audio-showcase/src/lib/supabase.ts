import { createClient } from '@supabase/supabase-js';
import { getConfig } from '../types/env';

const config = getConfig();

export const supabase = createClient(
  config.supabase.url,
  config.supabase.anonKey
);

// Database types
export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  audio_url?: string;
  duration?: string;
  created_at: string;
  updated_at: string;
  user_id: string;
  is_public: boolean;
  tags: string[];
}

export interface VoiceConfiguration {
  id: string;
  name: string;
  voice_id: string;
  settings: {
    tone: string;
    pitch: number;
    speed: number;
    stability: number;
    clarity: number;
  };
  user_id: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
}

export interface ApiUsageLog {
  id: string;
  user_id: string;
  endpoint: string;
  method: string;
  status_code: number;
  response_time_ms: number;
  tokens_used?: number;
  created_at: string;
  project_id?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  subscription_tier: 'free' | 'premium' | 'enterprise';
  api_key: string;
  preferences: {
    notifications: {
      email: boolean;
      usage_alerts: boolean;
      product_updates: boolean;
    };
    default_voice_settings: {
      stability: number;
      clarity: number;
      style: number;
    };
  };
  created_at: string;
  updated_at: string;
}

// Supabase helper functions
export const supabaseHelpers = {
  // Projects
  async getProjects(userId: string, isPublic?: boolean) {
    const query = supabase
      .from('projects')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });
    
    if (isPublic !== undefined) {
      query.eq('is_public', isPublic);
    }
    
    return query;
  },

  async createProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) {
    return supabase
      .from('projects')
      .insert(project)
      .select()
      .single();
  },

  async updateProject(id: string, updates: Partial<Project>) {
    return supabase
      .from('projects')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
  },

  async deleteProject(id: string) {
    return supabase
      .from('projects')
      .delete()
      .eq('id', id);
  },

  // Voice Configurations
  async getVoiceConfigurations(userId: string) {
    return supabase
      .from('voice_configurations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
  },

  async createVoiceConfiguration(config: Omit<VoiceConfiguration, 'id' | 'created_at' | 'updated_at'>) {
    return supabase
      .from('voice_configurations')
      .insert(config)
      .select()
      .single();
  },

  // Analytics
  async logApiUsage(log: Omit<ApiUsageLog, 'id' | 'created_at'>) {
    return supabase
      .from('api_usage_logs')
      .insert(log);
  },

  async getUsageAnalytics(userId: string, days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    return supabase
      .from('api_usage_logs')
      .select('*')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: false });
  },

  // User Profile
  async getUserProfile(userId: string) {
    return supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single();
  },

  async updateUserProfile(userId: string, updates: Partial<UserProfile>) {
    return supabase
      .from('user_profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
  },
};
