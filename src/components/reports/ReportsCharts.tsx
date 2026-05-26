import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { cropDistributionData, formatKg, getSilupaSummary } from '../../lib/silupaAnalytics';

const COLORS = [
  'hsl(142, 45%, 38%)',
  'hsl(28, 85%, 60%)',
  'hsl(200, 55%, 42%)',
  'hsl(42, 90%, 52%)',
  'hsl(8, 72%, 55%)',
  'hsl(260, 45%, 55%)',
  'hsl(34, 30%, 75%)',
];

export function ReportsCharts() {
  const summary = getSilupaSummary();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Distribusi Komoditas</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={cropDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {cropDistributionData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(0, 0%, 100%)',
                  border: '1px solid hsl(0, 0%, 90%)',
                  borderRadius: '8px',
                  color: 'hsl(210, 13%, 20%)',
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Ringkasan Bulan Ini</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <span className="text-foreground font-medium">Total Panen</span>
              <span className="text-2xl font-heading font-semibold text-foreground">{formatKg(summary.totalHarvestKg)}</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <span className="text-foreground font-medium">Distribusi Terkirim</span>
              <span className="text-2xl font-heading font-semibold text-foreground">{formatKg(summary.deliveredKg)}</span>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
              <span className="text-foreground font-medium">Stok di Lumbung</span>
              <span className="text-2xl font-heading font-semibold text-foreground">{formatKg(summary.totalStockKg)}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
