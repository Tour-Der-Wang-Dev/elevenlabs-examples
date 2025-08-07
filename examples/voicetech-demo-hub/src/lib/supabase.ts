import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || "https://your-project.supabase.co";
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY || "your-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface User {
  id: string;
  email: string;
  subscription_status: "free" | "basic" | "premium";
  created_at: string;
  updated_at: string;
}

export interface Demo {
  id: string;
  name: string;
  category: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  users: number;
  duration: string;
  features: string[];
  status: "free" | "premium";
  created_at: string;
}

export interface Plugin {
  id: string;
  name: string;
  description: string;
  developer_id: string;
  category: string;
  price: number;
  rating: number;
  downloads: number;
  verified: boolean;
  featured: boolean;
  tags: string[];
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  demo_access: string[];
  plan: "free" | "basic" | "premium";
  created_at: string;
  expires_at: string;
}

// Auth helpers
export const signUp = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  return { user, error };
};

// Data fetching helpers
export const getDemos = async () => {
  const { data, error } = await supabase
    .from("demos")
    .select("*")
    .order("rating", { ascending: false });

  return { data, error };
};

export const getPlugins = async () => {
  const { data, error } = await supabase
    .from("plugins")
    .select("*")
    .order("featured", { ascending: false });

  return { data, error };
};

export const getUserSubscription = async (userId: string) => {
  const { data, error } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .single();

  return { data, error };
};

// Real-time subscriptions
export const subscribeToUserChanges = (
  userId: string,
  callback: (payload: any) => void
) => {
  return supabase
    .channel("user-changes")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "users",
        filter: `id=eq.${userId}`,
      },
      callback
    )
    .subscribe();
};
