import { existsSync } from "node:fs";

if (existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
}

const required = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
];

const missing = required.filter((name) => !process.env[name]);

if (missing.length > 0) {
  console.error(
    `Konfigurasi environment belum lengkap: ${missing.join(", ")} belum diatur.`,
  );
  console.error(
    "Salin .env.example menjadi .env.local, isi nilainya, lalu jalankan ulang.",
  );
  process.exit(1);
}

console.log("Konfigurasi environment lengkap.");
