import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { harvestLots } from '../../data/silupaData';
import { formatKg, getLumbungName } from '../../lib/silupaAnalytics';

const statusColors = {
  tersimpan: 'bg-success/10 text-success border-success/20',
  didistribusikan: 'bg-primary/10 text-primary border-primary/20',
};

const statusLabels = {
  tersimpan: 'Tersimpan',
  didistribusikan: 'Didistribusikan',
};

export function InventoryTable() {
  return (
    <Card className="border-border">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">ID</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Komoditas</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Jumlah</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Kualitas</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Lumbung</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Petani</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Tanggal</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {harvestLots.map((item) => (
                <tr key={item.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-foreground">{item.id}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{item.crop}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{formatKg(item.quantityKg)}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{item.quality}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{getLumbungName(item.lumbungId)}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{item.farmer}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{item.harvestDate}</td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className={statusColors[item.status]}>
                      {statusLabels[item.status]}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
