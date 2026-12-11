# Supabase modules

Folder ini adalah lokasi tunggal untuk konfigurasi dan client Supabase.
Dependency `@supabase/supabase-js` dan `@supabase/ssr` dipasang pada MM-004;
koneksi ke project Supabase dilakukan pada MM-007.

Environment:

- Salin `.env.example` menjadi `.env.local` untuk pengembangan lokal.
- `.env.local` diabaikan Git dan tidak boleh berisi nilai yang di-commit.
- Variabel yang dibutuhkan: `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`, dan `SUPABASE_SERVICE_ROLE_KEY`.
- Jalankan `npm run env:check` untuk memeriksa kelengkapan environment lokal
  tanpa menampilkan nilainya.

Modul:

- `config.js` — membaca URL dan anon key lewat `src/lib/env.js`. Jika belum
  diisi, aplikasi memberi pesan yang menyebut variabel yang kurang.
- `client.js` — client browser (anon key) dengan directive `"use client"`.
  Hanya boleh memakai variabel `NEXT_PUBLIC_*`.
- `server.js` — client server per request dengan session berbasis cookie.
  Menggunakan `import "server-only"` dan tidak memakai service role key.
- `admin.js` — client service role. Menggunakan `import "server-only"` dan hanya
  boleh diimpor oleh route handler, server action, atau modul server.

Aturan batas server/client:

1. `SUPABASE_SERVICE_ROLE_KEY` hanya dibaca lewat `src/lib/server/env.js` dan
   dipakai di `admin.js`.
2. Modul `admin.js` tidak boleh diimpor dari komponen client.
3. Jangan menulis kredensial di source code atau file yang dilacak Git.
4. Komponen client hanya menerima data yang sudah diserialisasi, bukan client
   Supabase dengan akses istimewa.
