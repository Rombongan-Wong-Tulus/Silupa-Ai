import { Card, CardContent } from '../components/ui/card';
import { Leaf, Shield, TrendingUp } from 'lucide-react';

export function About() {
  return (
    <div className="space-y-8 pb-20 lg:pb-8 max-w-5xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-heading font-semibold text-foreground">Tentang SiLupa</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Sistem Lumbung Panen untuk membantu desa mencatat stok, memantau distribusi, dan membaca kondisi pangan secara cepat.
        </p>
      </div>

      <div className="relative rounded-lg overflow-hidden h-64 lg:h-96">
        <img
          src="https://images.unsplash.com/photo-1592503254549-9e3b1912a4f8?auto=format&fit=crop&w=1200&q=80"
          alt="gudang pertanian"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-border">
          <CardContent className="pt-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground">Transparansi</h3>
            <p className="text-muted-foreground">
              Setiap lot panen tercatat dari petani, desa asal, kualitas, sampai lumbung penyimpanan.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground">Efisiensi</h3>
            <p className="text-muted-foreground">
              Pengelola bisa melihat stok, kapasitas, dan pengiriman tanpa menghitung ulang secara manual.
            </p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardContent className="pt-6 space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-heading font-semibold text-foreground">Keberlanjutan</h3>
            <p className="text-muted-foreground">
              Data panen dan distribusi membantu desa mengambil keputusan pangan yang lebih adil dan tepat waktu.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border">
        <CardContent className="pt-6 space-y-4">
          <h2 className="text-2xl font-heading font-semibold text-foreground">Misi Kami</h2>
          <p className="text-foreground leading-relaxed">
            SiLupa dibuat sebagai contoh sistem digital untuk menghubungkan petani, pengelola lumbung, dan pihak
            distribusi. Data yang tersimpan bisa dipakai untuk membaca stok tersedia, komoditas terbesar, kapasitas
            lumbung, sampai kebutuhan pengiriman berikutnya.
          </p>
          <p className="text-foreground leading-relaxed">
            Pada versi ini, SiLupa juga dilengkapi Asisten AI berbasis Gemini. Tujuannya agar pengguna bisa bertanya
            langsung dengan bahasa sehari-hari, misalnya rata-rata stok semua lumbung atau komoditas yang paling banyak
            dipanen.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
