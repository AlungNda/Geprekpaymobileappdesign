import { Card } from "./ui/card";
import { Drumstick, ShoppingCart, CreditCard, FileText, Package, TrendingUp } from "lucide-react";

interface HomePageProps {
  onNavigate: (page: string) => void;
  totalTransactions: number;
}

export function HomePage({ onNavigate, totalTransactions }: HomePageProps) {
  const menuItems = [
    {
      icon: ShoppingCart,
      title: "Input Pesanan",
      description: "Buat pesanan baru",
      color: "bg-orange-500",
      page: "order",
    },
    {
      icon: CreditCard,
      title: "Pembayaran",
      description: "Proses pembayaran",
      color: "bg-green-500",
      page: "payment",
    },
    {
      icon: FileText,
      title: "Cetak Struk",
      description: "Lihat riwayat transaksi",
      color: "bg-blue-500",
      page: "receipt",
    },
    {
      icon: Package,
      title: "Manajemen Stok",
      description: "Kelola stok bahan",
      color: "bg-purple-500",
      page: "stock",
    },
    {
      icon: TrendingUp,
      title: "Laporan Penjualan",
      description: "Analisis penjualan",
      color: "bg-pink-500",
      page: "report",
    },
  ];

  return (
    <div className="pb-20">
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white p-3 rounded-full">
            <Drumstick className="w-8 h-8 text-orange-500" />
          </div>
          <div>
            <h1 className="text-white">GeprekPay</h1>
            <p className="text-orange-100 text-sm">Kasir Digital Ayam Geprek</p>
          </div>
        </div>
        
        <Card className="bg-white/20 backdrop-blur-sm border-white/30 p-4 text-white">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-orange-100 text-sm">Total Transaksi Hari Ini</p>
              <p className="text-white mt-1">{totalTransactions}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-100" />
          </div>
        </Card>
      </div>

      <div className="p-4">
        <h2 className="mb-4 text-gray-700">Menu Utama</h2>
        <div className="grid grid-cols-2 gap-3">
          {menuItems.map((item) => (
            <Card
              key={item.page}
              className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onNavigate(item.page)}
            >
              <div className={`${item.color} p-3 rounded-lg inline-block mb-3`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm mb-1">{item.title}</p>
              <p className="text-xs text-gray-500">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
