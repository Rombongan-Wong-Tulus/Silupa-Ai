import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';
import { reportRows } from '../../lib/silupaAnalytics';

export function ReportsTable() {
  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-foreground">Laporan Bulanan</CardTitle>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Download className="w-4 h-4 mr-2" strokeWidth={1.5} />
          Ekspor CSV
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Periode</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Total Panen</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Distribusi</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Rusak/Susut</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Pendapatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {reportRows.map((report) => (
                <tr key={report.period} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{report.period}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{report.harvest}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{report.distributed}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{report.damaged}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{report.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
