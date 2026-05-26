import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { MapPin, Calendar, Package } from 'lucide-react';
import { distributions } from '../../data/silupaData';
import { formatKg, getLumbungName } from '../../lib/silupaAnalytics';

const statusColors = {
  terkirim: 'bg-success/10 text-success border-success/20',
  'dalam-perjalanan': 'bg-warning/10 text-warning border-warning/20',
  menunggu: 'bg-muted text-muted-foreground border-border',
};

const statusLabels = {
  terkirim: 'Terkirim',
  'dalam-perjalanan': 'Dalam perjalanan',
  menunggu: 'Menunggu',
};

export function DistributionTimeline() {
  return (
    <div className="space-y-4">
      {distributions.map((dist) => (
        <Card key={dist.id} className="border-border hover:bg-muted/50 transition-colors">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{dist.id}</span>
                  <Badge variant="outline" className={statusColors[dist.status]}>
                    {statusLabels[dist.status]}
                  </Badge>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs text-muted-foreground">Dari</p>
                      <p className="text-sm font-medium text-foreground">{getLumbungName(dist.sourceLumbungId)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs text-muted-foreground">Tujuan</p>
                      <p className="text-sm font-medium text-foreground">{dist.destination}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs text-muted-foreground">Jumlah</p>
                      <p className="text-sm font-medium text-foreground">{formatKg(dist.quantityKg)}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-sm">{dist.date}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
