import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { harvestLots, lumbungs } from '../../data/silupaData';

interface AddHarvestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const cropCategories = Array.from(new Set(harvestLots.map((item) => item.category)));

export function AddHarvestModal({ open, onOpenChange }: AddHarvestModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-card text-foreground border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Tambah Data Panen</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="crop" className="text-foreground">Komoditas</Label>
            <Select>
              <SelectTrigger id="crop" className="bg-background text-foreground border-border">
                <SelectValue placeholder="Pilih komoditas" />
              </SelectTrigger>
              <SelectContent className="bg-popover text-popover-foreground border-border">
                {cropCategories.map((category) => (
                  <SelectItem key={category} value={category.toLowerCase()}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="quantity" className="text-foreground">Jumlah (kg)</Label>
            <Input id="quantity" type="number" placeholder="Masukkan jumlah panen" className="bg-background text-foreground border-border" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quality" className="text-foreground">Kualitas</Label>
            <Select>
              <SelectTrigger id="quality" className="bg-background text-foreground border-border">
                <SelectValue placeholder="Pilih kualitas" />
              </SelectTrigger>
              <SelectContent className="bg-popover text-popover-foreground border-border">
                <SelectItem value="a">Kualitas A</SelectItem>
                <SelectItem value="b">Kualitas B</SelectItem>
                <SelectItem value="c">Kualitas C</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="lumbung" className="text-foreground">Lumbung</Label>
            <Select>
              <SelectTrigger id="lumbung" className="bg-background text-foreground border-border">
                <SelectValue placeholder="Pilih lumbung" />
              </SelectTrigger>
              <SelectContent className="bg-popover text-popover-foreground border-border">
                {lumbungs.map((lumbung) => (
                  <SelectItem key={lumbung.id} value={lumbung.id}>
                    {lumbung.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date" className="text-foreground">Tanggal Panen</Label>
            <Input id="date" type="date" className="bg-background text-foreground border-border" />
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="bg-background text-foreground border-border hover:bg-muted"
          >
            Batal
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Simpan Panen
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
