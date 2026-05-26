import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { harvestTrendData } from '../../lib/silupaAnalytics';

export function HarvestTrendsChart() {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Tren Panen Bulanan</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={harvestTrendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 90%)" />
            <XAxis dataKey="month" stroke="hsl(0, 0%, 40%)" />
            <YAxis stroke="hsl(0, 0%, 40%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(0, 0%, 90%)',
                borderRadius: '8px',
                color: 'hsl(210, 13%, 20%)',
              }}
            />
            <Line
              type="monotone"
              dataKey="panen"
              stroke="hsl(142, 45%, 38%)"
              strokeWidth={2}
              dot={{ fill: 'hsl(142, 45%, 38%)', r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="distribusi"
              stroke="hsl(28, 85%, 60%)"
              strokeWidth={2}
              dot={{ fill: 'hsl(28, 85%, 60%)', r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
