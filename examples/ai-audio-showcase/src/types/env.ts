export interface AppConfig {
  elevenlabs: {
    apiKey: string;
    apiUrl: string;
  };
  supabase: {
    url: string;
    anonKey: string;
  };
  app: {
    name: string;
    url: string;
    description: string;
  };
  features: {
    analytics: boolean;
    collaboration: boolean;
    premiumFeatures: boolean;
  };
  dev: {
    mode: boolean;
    logLevel: "debug" | "info" | "warn" | "error";
  };
}

export const getConfig = (): AppConfig => ({
  elevenlabs: {
    apiKey: import.meta.env.VITE_ELEVENLABS_API_KEY || "",
    apiUrl:
      import.meta.env.VITE_ELEVENLABS_API_URL || "https://api.elevenlabs.io",
  },
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL || "",
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
  },
  app: {
    name: import.meta.env.VITE_APP_NAME || "AI Audio Showcase",
    url: import.meta.env.VITE_APP_URL || "http://localhost:5173",
    description:
      import.meta.env.VITE_APP_DESCRIPTION || "Professional AI Audio Platform",
  },
  features: {
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS === "true",
    collaboration: import.meta.env.VITE_ENABLE_COLLABORATION === "true",
    premiumFeatures: import.meta.env.VITE_ENABLE_PREMIUM_FEATURES === "true",
  },
  dev: {
    mode: import.meta.env.VITE_DEV_MODE === "true",
    logLevel:
      (import.meta.env.VITE_LOG_LEVEL as AppConfig["dev"]["logLevel"]) ||
      "info",
  },
});
