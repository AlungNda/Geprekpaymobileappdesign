import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Plus, Minus, Trash2 } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const MENU_DATA: Omit<MenuItem, "quantity">[] = [
  {
    id: 1,
    name: "Ayam Geprek Original",
    price: 15000,
    image: "https://images.unsplash.com/photo-1672856399624-61b47d70d339?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmllZCUyMGNoaWNrZW4lMjBjcmlzcHl8ZW58MXx8fHwxNjEzNzY2MTZ8MA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 2,
    name: "Ayam Geprek Sambal Matah",
    price: 18000,
    image: "https://images.unsplash.com/photo-1734987942068-a1a459d65d3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGljeSUyMGNoaWNrZW4lMjB3aW5nc3xlbnwxfHx8fDE3NjE0MDYyMTh8MA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 3,
    name: "Ayam Geprek Mozarella",
    price: 20000,
    image: "https://images.unsplash.com/photo-1566918214014-a3b3e0132267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwbnVnZ2V0cyUyMGdvbGRlbnxlbnwxfHx8fDE3NjE0NTc2MzN8MA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 4,
    name: "Ayam Geprek Jumbo",
    price: 25000,
    image: "https://images.unsplash.com/photo-1627662236294-a169e5464871?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwdGVuZGVycyUyMGNyaXNweXxlbnwxfHx8fDE3NjEzODU1NzZ8MA&ixlib=rb-4.1.0&q=80&w=400",
  },
];

interface OrderPageProps {
  onSaveOrder: (items: MenuItem[]) => void;
}

export function OrderPage({ onSaveOrder }: OrderPageProps) {
  const [orderItems, setOrderItems] = useState<MenuItem[]>([]);

  const addItem = (menuItem: Omit<MenuItem, "quantity">) => {
    const existingItem = orderItems.find((item) => item.id === menuItem.id);
    
    if (existingItem) {
      setOrderItems(
        orderItems.map((item) =>
          item.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setOrderItems([...orderItems, { ...menuItem, quantity: 1 }]);
    }
  };

  const incrementQuantity = (id: number) => {
    setOrderItems(
      orderItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementQuantity = (id: number) => {
    const item = orderItems.find((item) => item.id === id);
    if (item && item.quantity > 1) {
      setOrderItems(
        orderItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    }
  };

  const removeItem = (id: number) => {
    setOrderItems(orderItems.filter((item) => item.id !== id));
  };

  const handleSaveOrder = () => {
    if (orderItems.length === 0) {
      toast.error("Data belum lengkap", {
        description: "Silakan tambahkan minimal satu item ke pesanan",
      });
      return;
    }
    
    onSaveOrder(orderItems);
    toast.success("Pesanan berhasil disimpan");
  };

  const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="pb-20">
      <div className="bg-white shadow-sm sticky top-0 z-10 p-4 border-b">
        <h2 className="text-orange-600">Input Pesanan</h2>
        <p className="text-gray-500 text-sm mt-1">Pilih menu yang dipesan</p>
      </div>

      <div className="p-4 space-y-4">
        <div>
          <h3 className="mb-3 text-gray-700">Daftar Menu</h3>
          <div className="grid grid-cols-2 gap-3">
            {MENU_DATA.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => addItem(item)}
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-32 object-cover"
                />
                <div className="p-3">
                  <p className="text-sm">{item.name}</p>
                  <p className="text-orange-600 mt-1">
                    Rp {item.price.toLocaleString("id-ID")}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {orderItems.length > 0 && (
          <div>
            <h3 className="mb-3 text-gray-700">Keranjang Pesanan ({totalItems})</h3>
            <div className="space-y-2">
              {orderItems.map((item) => (
                <Card key={item.id} className="p-3">
                  <div className="flex items-center gap-3">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="text-sm">{item.name}</p>
                      <p className="text-orange-600 text-sm">
                        Rp {item.price.toLocaleString("id-ID")}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-8 w-8"
                        onClick={() => decrementQuantity(item.id)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-8 w-8"
                        onClick={() => incrementQuantity(item.id)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="destructive"
                        className="h-8 w-8"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Button
              onClick={handleSaveOrder}
              className="w-full mt-4 bg-orange-500 hover:bg-orange-600"
            >
              Simpan Pesanan
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
