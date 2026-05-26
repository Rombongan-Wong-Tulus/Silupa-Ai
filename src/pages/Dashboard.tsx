import { KPICard } from '../components/dashboard/KPICard';
import { HarvestTrendsChart } from '../components/dashboard/HarvestTrendsChart';
import { StorageCapacityChart } from '../components/dashboard/StorageCapacityChart';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { Package, TrendingUp, Truck } from 'lucide-react';
import { formatKg, formatPercent, getSilupaSummary } from '../lib/silupaAnalytics';

export function Dashboard() {
  const summary = getSilupaSummary();

  return (
    <div className="space-y-8 pb-20 lg:pb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <KPICard
          title="Total Panen"
          value={formatKg(summary.totalHarvestKg)}
          change={`${summary.harvestLotCount} lot panen`}
          trend="up"
          icon={Package}
        />
        <KPICard
          title="Stok Tersedia"
          value={formatKg(summary.totalStockKg)}
          change={`${formatPercent(summary.totalUtilizationPercent)} kapasitas`}
          trend="up"
          icon={TrendingUp}
        />
        <KPICard
          title="Distribusi Terkirim"
          value={formatKg(summary.deliveredKg)}
          change={`${formatKg(summary.inTransitKg)} berjalan`}
          trend="up"
          icon={Truck}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HarvestTrendsChart />
        <StorageCapacityChart />
      </div>

      <RecentActivity />
    </div>
  );
}
