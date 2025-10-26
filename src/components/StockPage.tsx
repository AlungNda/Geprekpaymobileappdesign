import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { toast } from "sonner@2.0.3";
import { Plus, Edit, Trash2 } from "lucide-react";

interface StockItem {
  id: number;
  name: string;
  quantity: number;
  unit: string;
  minStock: number;
}

const INITIAL_STOCK: StockItem[] = [
  { id: 1, name: "Ayam Potong", quantity: 50, unit: "pcs", minStock: 20 },
  { id: 2, name: "Cabai Rawit", quantity: 15, unit: "kg", minStock: 10 },
  { id: 3, name: "Bawang Putih", quantity: 8, unit: "kg", minStock: 5 },
  { id: 4, name: "Tepung Crispy", quantity: 25, unit: "kg", minStock: 10 },
  { id: 5, name: "Minyak Goreng", quantity: 30, unit: "liter", minStock: 15 },
];

export function StockPage() {
  const [stockItems, setStockItems] = useState<StockItem[]>(INITIAL_STOCK);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StockItem | null>(null);
  const [deleteItemId, setDeleteItemId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    unit: "",
    minStock: "",
  });

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({ name: "", quantity: "", unit: "", minStock: "" });
    setIsDialogOpen(true);
  };

  const handleEdit = (item: StockItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      quantity: item.quantity.toString(),
      unit: item.unit,
      minStock: item.minStock.toString(),
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setDeleteItemId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (deleteItemId) {
      setStockItems(stockItems.filter((item) => item.id !== deleteItemId));
      toast.success("Stok berhasil dihapus");
      setIsDeleteDialogOpen(false);
      setDeleteItemId(null);
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.quantity || !formData.unit || !formData.minStock) {
      toast.error("Semua field harus diisi");
      return;
    }

    if (editingItem) {
      setStockItems(
        stockItems.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                name: formData.name,
                quantity: parseInt(formData.quantity),
                unit: formData.unit,
                minStock: parseInt(formData.minStock),
              }
            : item
        )
      );
      toast.success("Stok berhasil diperbarui");
    } else {
      const newItem: StockItem = {
        id: Math.max(...stockItems.map((i) => i.id), 0) + 1,
        name: formData.name,
        quantity: parseInt(formData.quantity),
        unit: formData.unit,
        minStock: parseInt(formData.minStock),
      };
      setStockItems([...stockItems, newItem]);
      toast.success("Stok berhasil ditambahkan");
    }

    setIsDialogOpen(false);
  };

  const getStockStatus = (item: StockItem) => {
    if (item.quantity <= item.minStock) {
      return { label: "Stok Rendah", variant: "destructive" as const };
    } else if (item.quantity <= item.minStock * 1.5) {
      return { label: "Perhatian", variant: "default" as const };
    }
    return { label: "Tersedia", variant: "default" as const };
  };

  return (
    <div className="pb-20">
      <div className="bg-white shadow-sm sticky top-0 z-10 p-4 border-b">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-orange-600">Manajemen Stok</h2>
            <p className="text-gray-500 text-sm mt-1">Kelola stok bahan baku</p>
          </div>
          <Button
            onClick={handleAdd}
            className="bg-orange-500 hover:bg-orange-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Tambah
          </Button>
        </div>
      </div>

      <div className="p-4">
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Bahan</TableHead>
                <TableHead>Jumlah</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stockItems.map((item) => {
                const status = getStockStatus(item);
                return (
                  <TableRow key={item.id}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>
                      {item.quantity} {item.unit}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={status.variant}
                        className={
                          status.label === "Tersedia"
                            ? "bg-green-500 hover:bg-green-600"
                            : status.label === "Perhatian"
                            ? "bg-yellow-500 hover:bg-yellow-600"
                            : ""
                        }
                      >
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8"
                          onClick={() => handleEdit(item)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="destructive"
                          className="h-8 w-8"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Card>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Edit Stok" : "Tambah Stok"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Nama Bahan</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Contoh: Ayam Potong"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quantity">Jumlah</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({ ...formData, quantity: e.target.value })
                  }
                  placeholder="50"
                />
              </div>
              <div>
                <Label htmlFor="unit">Satuan</Label>
                <Input
                  id="unit"
                  value={formData.unit}
                  onChange={(e) =>
                    setFormData({ ...formData, unit: e.target.value })
                  }
                  placeholder="pcs/kg/liter"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="minStock">Stok Minimum</Label>
              <Input
                id="minStock"
                type="number"
                value={formData.minStock}
                onChange={(e) =>
                  setFormData({ ...formData, minStock: e.target.value })
                }
                placeholder="20"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Batal
            </Button>
            <Button
              onClick={handleSave}
              className="bg-orange-500 hover:bg-orange-600"
            >
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus item ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-500 hover:bg-red-600"
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
