import "server-only";

import { createClient } from "@supabase/supabase-js";

import { getSupabaseServiceRoleKey } from "@/lib/server/env";

import { getSupabaseUrl } from "./config";

let adminClient;

export function createAdminClient() {
  if (!adminClient) {
    const serviceRoleKey = getSupabaseServiceRoleKey();

    adminClient = createClient(getSupabaseUrl(), serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }

  return adminClient;
}
