import { getSupabaseEnv } from "@/lib/env";

export function getSupabaseUrl() {
  return getSupabaseEnv().url;
}

export function getSupabaseAnonKey() {
  return getSupabaseEnv().anonKey;
}
