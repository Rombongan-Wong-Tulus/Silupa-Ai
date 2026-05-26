import { Card, CardContent } from '../components/ui/card';
import { BarChart3, CheckCircle2, Database, Warehouse } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: 'Input Data Panen',
    description: 'Petani atau admin memasukkan komoditas, jumlah, kualitas, tanggal panen, dan lumbung tujuan.',
  },
  {
    icon: Warehouse,
    title: 'Simpan di Lumbung',
    description: 'Sistem mencatat stok tiap lumbung beserta kapasitas, suhu, kelembapan, dan pengelola.',
  },
  {
    icon: BarChart3,
    title: 'Pantau & Distribusikan',
    description: 'Pengguna memantau laporan, mengatur distribusi, lalu bertanya ke AI berdasarkan data yang sama.',
  },
];

const features = [
  'Pelacakan stok di enam lumbung dengan kapasitas dan kondisi penyimpanan.',
  'Data kualitas A, B, dan C untuk membantu prioritas distribusi.',
  'Pelacakan pengiriman dengan status terkirim, berjalan, atau menunggu.',
  'Grafik panen, laporan bulanan, dan ringkasan pendapatan.',
  'Asisten AI yang bisa menjawab pertanyaan dari dataset SiLupa.',
];

export function HowItWorks() {
  return (
    <div className="space-y-8 pb-20 lg:pb-8 max-w-5xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-heading font-semibold text-foreground">Cara Kerja</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Tiga langkah sederhana untuk mencatat panen, menjaga stok, dan membaca data lumbung.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div key={step.title} className="relative">
            <Card className="border-border h-full">
              <CardContent className="pt-6 space-y-4">
                <div className="w-16 h-16 rounded-lg bg-gradient-1 flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-heading font-semibold text-primary">
                      {(index + 1).toString().padStart(2, '0')}
                    </span>
                    <h3 className="text-xl font-heading font-semibold text-foreground">{step.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </CardContent>
            </Card>
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
            )}
          </div>
        ))}
      </div>

      <Card className="border-border bg-gradient-to-br from-primary/5 to-tertiary/5">
        <CardContent className="pt-6 space-y-4">
          <h2 className="text-2xl font-heading font-semibold text-foreground">Fitur Utama</h2>
          <ul className="space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                <p className="text-foreground">{feature}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
