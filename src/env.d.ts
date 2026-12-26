/// <reference types="astro/client" />

import type { Runtime } from "@astrojs/cloudflare";
import type { SupabaseClient, User } from "@supabase/supabase-js";

interface RuntimeEnv {
  SUPABASE_URL?: string;
  SUPABASE_PUBLISHABLE_KEY?: string;
}

declare global {
  namespace App {
    interface Locals extends Partial<Runtime<RuntimeEnv>> {
      supabase: SupabaseClient;
      user: User | null;
    }
  }

  interface ImportMetaEnv {
    readonly SUPABASE_URL: string;
    readonly SUPABASE_PUBLISHABLE_KEY: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

export {};
