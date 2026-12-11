import "server-only";

export function getSupabaseServiceRoleKey() {
  const value = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!value) {
    throw new Error(
      "Konfigurasi server belum lengkap: SUPABASE_SERVICE_ROLE_KEY belum diatur. " +
        "Salin .env.example menjadi .env.local, isi nilainya, lalu jalankan ulang server.",
    );
  }

  return value;
}
