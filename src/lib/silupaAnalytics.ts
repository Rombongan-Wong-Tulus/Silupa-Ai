import {
  distributions,
  harvestLots,
  lumbungs,
  monthlyReports,
  type DistributionStatus,
  type QualityGrade,
} from "../data/silupaData";

type TotalsByName = Record<string, number>;

const sum = <T>(items: T[], picker: (item: T) => number) =>
  items.reduce((total, item) => total + picker(item), 0);

const groupSum = <T>(items: T[], group: (item: T) => string, value: (item: T) => number) =>
  items.reduce<TotalsByName>((result, item) => {
    const key = group(item);
    return { ...result, [key]: (result[key] ?? 0) + value(item) };
  }, {});

const getLargestEntry = (totals: TotalsByName): [string, number] =>
  Object.entries(totals).sort((a, b) => b[1] - a[1])[0] ?? ["-", 0];

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("id-ID", { maximumFractionDigits: 1 }).format(value);

export const formatKg = (value: number) => `${formatNumber(value)} kg`;

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

export const formatPercent = (value: number) => `${formatNumber(value)}%`;

export const getLumbungById = (id: string) =>
  lumbungs.find((lumbung) => lumbung.id === id);

export const getLumbungName = (id: string) => getLumbungById(id)?.name ?? id;

export const getUtilizationPercent = (currentStockKg: number, capacityKg: number) =>
  Number(((currentStockKg / capacityKg) * 100).toFixed(1));

export function getSilupaSummary() {
  const totalHarvestKg = sum(harvestLots, (item) => item.quantityKg);
  const totalStockKg = sum(lumbungs, (item) => item.currentStockKg);
  const totalCapacityKg = sum(lumbungs, (item) => item.capacityKg);
  const deliveredKg = sum(
    distributions.filter((item) => item.status === "terkirim"),
    (item) => item.quantityKg,
  );
  const inTransitKg = sum(
    distributions.filter((item) => item.status === "dalam-perjalanan"),
    (item) => item.quantityKg,
  );
  const pendingKg = sum(
    distributions.filter((item) => item.status === "menunggu"),
    (item) => item.quantityKg,
  );
  const averageLumbungStockKg = totalStockKg / lumbungs.length;
  const totalUtilizationPercent = getUtilizationPercent(totalStockKg, totalCapacityKg);
  const lumbungsWithUtilization = lumbungs.map((lumbung) => ({
    ...lumbung,
    utilizationPercent: getUtilizationPercent(lumbung.currentStockKg, lumbung.capacityKg),
  }));
  const mostFullLumbung = [...lumbungsWithUtilization].sort(
    (a, b) => b.utilizationPercent - a.utilizationPercent,
  )[0];
  const lowestStockLumbung = [...lumbungsWithUtilization].sort(
    (a, b) => a.currentStockKg - b.currentStockKg,
  )[0];
  const harvestByCategory = groupSum(harvestLots, (item) => item.category, (item) => item.quantityKg);
  const [topCategory, topCategoryKg] = getLargestEntry(harvestByCategory);
  const qualityByQuantity = groupSum(harvestLots, (item) => item.quality, (item) => item.quantityKg);

  return {
    totalHarvestKg,
    harvestLotCount: harvestLots.length,
    totalStockKg,
    totalCapacityKg,
    deliveredKg,
    inTransitKg,
    pendingKg,
    averageLumbungStockKg,
    totalUtilizationPercent,
    lumbungsWithUtilization,
    mostFullLumbung,
    lowestStockLumbung,
    harvestByCategory,
    topCategory,
    topCategoryKg,
    qualityByQuantity,
  };
}

export const harvestTrendData = monthlyReports.map((report) => ({
  month: report.month.split(" ")[0],
  panen: report.harvestKg,
  distribusi: report.distributedKg,
}));

export const storageCapacityData = lumbungs.map((lumbung) => {
  const terisi = getUtilizationPercent(lumbung.currentStockKg, lumbung.capacityKg);

  return {
    lumbung: lumbung.name.replace("Lumbung ", ""),
    terisi,
    kosong: Number((100 - terisi).toFixed(1)),
  };
});

export const cropDistributionData = Object.entries(
  groupSum(harvestLots, (item) => item.category, (item) => item.quantityKg),
)
  .map(([name, value]) => ({ name, value }))
  .sort((a, b) => b.value - a.value);

export const reportRows = monthlyReports.map((report) => ({
  period: report.month,
  harvest: formatKg(report.harvestKg),
  distributed: formatKg(report.distributedKg),
  damaged: formatKg(report.damagedKg),
  revenue: formatCurrency(report.revenue),
}));

export function getDataContextForAI() {
  const summary = getSilupaSummary();

  return {
    ringkasan: {
      totalPanenKg: summary.totalHarvestKg,
      stokTersediaKg: summary.totalStockKg,
      kapasitasTotalKg: summary.totalCapacityKg,
      distribusiTerkirimKg: summary.deliveredKg,
      distribusiDalamPerjalananKg: summary.inTransitKg,
      distribusiMenungguKg: summary.pendingKg,
      rataRataStokPerLumbungKg: Number(summary.averageLumbungStockKg.toFixed(1)),
      tingkatKeterisianTotalPersen: summary.totalUtilizationPercent,
      komoditasTerbanyak: summary.topCategory,
      komoditasTerbanyakKg: summary.topCategoryKg,
      lumbungPalingPenuh: summary.mostFullLumbung?.name,
      keterisianLumbungPalingPenuhPersen: summary.mostFullLumbung?.utilizationPercent,
    },
    lumbung: summary.lumbungsWithUtilization.map((item) => ({
      id: item.id,
      nama: item.name,
      lokasi: item.location,
      pengelola: item.manager,
      kapasitasKg: item.capacityKg,
      stokKg: item.currentStockKg,
      keterisianPersen: item.utilizationPercent,
      kelembapanPersen: item.humidityPercent,
      suhuC: item.temperatureCelsius,
    })),
    panen: harvestLots.map((item) => ({
      id: item.id,
      komoditas: item.crop,
      kategori: item.category,
      jumlahKg: item.quantityKg,
      kualitas: item.quality,
      lumbung: getLumbungName(item.lumbungId),
      petani: item.farmer,
      desa: item.village,
      tanggalPanen: item.harvestDate,
      status: item.status,
    })),
    distribusi: distributions.map((item) => ({
      id: item.id,
      sumber: getLumbungName(item.sourceLumbungId),
      tujuan: item.destination,
      jenisTujuan: item.destinationType,
      komoditas: item.crop,
      jumlahKg: item.quantityKg,
      tanggal: item.date,
      status: item.status,
      pengemudi: item.driver,
    })),
    laporanBulanan: monthlyReports,
  };
}

const localIntro =
  "Gemini belum aktif, jadi jawaban ini dihitung langsung dari dataset SiLupa di aplikasi.";

const normalize = (value: string) => value.toLowerCase();

const getCategoryFromQuestion = (question: string) => {
  const normalized = normalize(question);
  const categories = Array.from(new Set(harvestLots.map((item) => item.category)));
  return categories.find((category) => normalized.includes(category.toLowerCase()));
};

const getHarvestTotalByCategory = (category: string) =>
  sum(
    harvestLots.filter((item) => item.category === category),
    (item) => item.quantityKg,
  );

const getQualityBreakdown = () => {
  const summary = getSilupaSummary();
  return (["A", "B", "C"] as QualityGrade[])
    .map((grade) => `kualitas ${grade}: ${formatKg(summary.qualityByQuantity[grade] ?? 0)}`)
    .join(", ");
};

const getDistributionTotal = (status: DistributionStatus) =>
  sum(
    distributions.filter((item) => item.status === status),
    (item) => item.quantityKg,
  );

export function answerFromLocalData(question: string) {
  const normalized = normalize(question);
  const summary = getSilupaSummary();
  const category = getCategoryFromQuestion(question);

  if (normalized.includes("rata") && (normalized.includes("lumbung") || normalized.includes("stok"))) {
    return `${localIntro} Rata-rata stok per lumbung adalah ${formatKg(
      summary.averageLumbungStockKg,
    )}. Total stok saat ini ${formatKg(summary.totalStockKg)} dari ${lumbungs.length} lumbung.`;
  }

  if (normalized.includes("paling penuh") || normalized.includes("kapasitas")) {
    return `${localIntro} Lumbung paling penuh adalah ${summary.mostFullLumbung?.name} di ${
      summary.mostFullLumbung?.location
    }, terisi ${formatPercent(summary.mostFullLumbung?.utilizationPercent ?? 0)} atau ${formatKg(
      summary.mostFullLumbung?.currentStockKg ?? 0,
    )} dari kapasitas ${formatKg(summary.mostFullLumbung?.capacityKg ?? 0)}.`;
  }

  if (normalized.includes("total panen")) {
    if (category) {
      return `${localIntro} Total panen kategori ${category} adalah ${formatKg(
        getHarvestTotalByCategory(category),
      )}.`;
    }

    return `${localIntro} Total seluruh panen yang tercatat adalah ${formatKg(
      summary.totalHarvestKg,
    )} dari ${harvestLots.length} lot panen.`;
  }

  if (normalized.includes("komoditas") || normalized.includes("terbanyak") || normalized.includes("terbesar")) {
    return `${localIntro} Komoditas dengan volume terbesar adalah ${summary.topCategory}, total ${formatKg(
      summary.topCategoryKg,
    )}. Rinciannya: ${Object.entries(summary.harvestByCategory)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => `${name} ${formatKg(value)}`)
      .join("; ")}.`;
  }

  if (normalized.includes("kualitas") || normalized.includes("grade")) {
    return `${localIntro} Distribusi kualitas berdasarkan volume adalah ${getQualityBreakdown()}.`;
  }

  if (normalized.includes("distribusi") || normalized.includes("pengiriman")) {
    return `${localIntro} Distribusi terkirim berjumlah ${formatKg(
      getDistributionTotal("terkirim"),
    )}, dalam perjalanan ${formatKg(getDistributionTotal("dalam-perjalanan"))}, dan menunggu ${formatKg(
      getDistributionTotal("menunggu"),
    )}.`;
  }

  return `${localIntro} Ringkasannya: total panen ${formatKg(summary.totalHarvestKg)}, stok tersedia ${formatKg(
    summary.totalStockKg,
  )}, rata-rata stok per lumbung ${formatKg(summary.averageLumbungStockKg)}, dan komoditas terbesar adalah ${
    summary.topCategory
  } (${formatKg(summary.topCategoryKg)}). Coba tanya lebih spesifik, misalnya "rata-rata stok semua lumbung" atau "komoditas apa yang paling banyak?".`;
}
