const REQUIRED_PUBLIC_SUPABASE_VARS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
];

export function getSupabaseEnv() {
  const values = {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  };

  const missing = REQUIRED_PUBLIC_SUPABASE_VARS.filter(
    (name) => !process.env[name],
  );

  if (missing.length > 0) {
    throw new Error(
      `Konfigurasi Supabase belum lengkap: ${missing.join(", ")} belum diatur. ` +
        "Salin .env.example menjadi .env.local, isi nilainya, lalu jalankan ulang server.",
    );
  }

  return values;
}
