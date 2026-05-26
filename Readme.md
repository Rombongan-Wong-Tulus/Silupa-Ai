# SiLupa - Sistem Lumbung Panen

SiLupa adalah dashboard React untuk mencatat panen, memantau stok lumbung, melihat distribusi, dan bertanya ke Asisten AI berbasis data aplikasi. Proyek ini dibuat dengan React, Vite, TypeScript, Tailwind CSS, Radix UI, lucide-react, dan Recharts.

## Fitur

- Dasbor ringkasan total panen, stok tersedia, kapasitas lumbung, dan distribusi.
- Inventaris dengan banyak data lot panen dari berbagai petani dan desa.
- Pelacakan distribusi dari lumbung ke pasar, koperasi, UMKM, dan program sosial.
- Laporan bulanan dengan grafik komoditas, panen, distribusi, susut, dan pendapatan.
- Asisten AI SiLupa untuk menjawab pertanyaan seperti rata-rata stok lumbung, komoditas terbanyak, dan status pengiriman.

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka URL yang muncul di terminal, biasanya `http://localhost:5173`.

## Mengaktifkan Gemini API

1. Salin `.env.example` menjadi `.env`.
2. Isi API key Gemini:

```bash
VITE_GEMINI_API_KEY=isi_api_key_gemini_kamu
VITE_GEMINI_MODEL=gemini-2.5-flash
```

3. Jalankan ulang development server.

Jika `VITE_GEMINI_API_KEY` belum diisi, halaman Asisten AI tetap bisa menjawab beberapa pertanyaan memakai perhitungan lokal dari dataset SiLupa.

Catatan: karena aplikasi ini masih frontend-only, key dengan prefix `VITE_` akan ikut terbaca di browser. Untuk produksi, panggilan Gemini sebaiknya dipindah ke backend.

## Build

```bash
npm run build
```

Output produksi akan dibuat di folder `dist`.

## Menjalankan dengan Docker

Pastikan file `.env` sudah berisi API key Gemini jika ingin Asisten AI memakai Gemini:

```env
VITE_GEMINI_API_KEY=isi_api_key_gemini_kamu
VITE_GEMINI_MODEL=gemini-2.5-flash
```

Jalankan di VPS:

```bash
docker compose up -d --build
```

Aplikasi akan tersedia di:

```bash
http://127.0.0.1:8888
```

Port Docker hanya dibuka ke `127.0.0.1`, jadi akses publik sebaiknya lewat Nginx host VPS di domain kamu.

## Deploy ke VPS dengan Domain dan SSL

Contoh ini memakai domain `silupa.ricoagista.my.id`, Docker untuk aplikasi, dan Nginx host VPS sebagai reverse proxy.

1. Arahkan DNS domain ke IP VPS.

   Buat record:

   ```text
   Type: A
   Name: silupa
   Value: IP_VPS_KAMU
   ```

2. Jalankan aplikasi Docker di VPS.

   ```bash
   docker compose up -d --build
   docker compose ps
   ```

3. Install Nginx dan Certbot di VPS Ubuntu/Debian.

   ```bash
   sudo apt update
   sudo apt install -y nginx certbot python3-certbot-nginx
   ```

4. Pasang konfigurasi Nginx reverse proxy.

   ```bash
   sudo cp deploy/nginx/silupa.ricoagista.my.id.conf /etc/nginx/sites-available/silupa.ricoagista.my.id
   sudo ln -s /etc/nginx/sites-available/silupa.ricoagista.my.id /etc/nginx/sites-enabled/silupa.ricoagista.my.id
   sudo nginx -t
   sudo systemctl reload nginx
   ```

5. Aktifkan SSL Lets Encrypt.

   ```bash
   sudo certbot --nginx -d silupa.ricoagista.my.id
   ```

   Pilih opsi redirect HTTP ke HTTPS jika ditanya.

6. Pastikan firewall membuka HTTP dan HTTPS.

   ```bash
   sudo ufw allow 'Nginx Full'
   sudo ufw status
   ```

Setelah selesai, aplikasi bisa dibuka di `https://silupa.ricoagista.my.id`.

Alternatif tanpa Compose:

```bash
docker build \
  --build-arg VITE_GEMINI_API_KEY=isi_api_key_gemini_kamu \
  --build-arg VITE_GEMINI_MODEL=gemini-2.5-flash \
  -t silupa .

docker run -d --name silupa -p 8888:8888 --restart unless-stopped silupa
```

## Struktur Penting

- `src/data/silupaData.ts` berisi dataset lumbung, panen, distribusi, laporan, dan aktivitas.
- `src/lib/silupaAnalytics.ts` berisi perhitungan ringkasan, grafik, konteks AI, dan fallback jawaban lokal.
- `src/lib/geminiAssistant.ts` berisi integrasi REST Gemini API.
- `src/pages/AIAssistant.tsx` berisi halaman chat Asisten AI.
