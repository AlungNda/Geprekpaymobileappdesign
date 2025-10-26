import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { toast } from "sonner@2.0.3";
import { QrCode, Banknote, FileText } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface PaymentPageProps {
  orderItems: MenuItem[];
  onPaymentComplete: (transaction: Transaction) => void;
}

export interface Transaction {
  id: string;
  date: string;
  items: MenuItem[];
  total: number;
  paymentMethod: string;
  status: string;
}

export function PaymentPage({ orderItems, onPaymentComplete }: PaymentPageProps) {
  const [paymentMethod, setPaymentMethod] = useState<string>("tunai");
  const [showQRIS, setShowQRIS] = useState(false);

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handlePayment = () => {
    if (paymentMethod === "qris") {
      setShowQRIS(true);
    } else {
      completePayment();
    }
  };

  const completePayment = () => {
    const transaction: Transaction = {
      id: `TRX${Date.now()}`,
      date: new Date().toLocaleString("id-ID"),
      items: orderItems,
      total,
      paymentMethod: paymentMethod === "qris" ? "QRIS" : "Tunai",
      status: "Berhasil",
    };

    onPaymentComplete(transaction);
    toast.success("Pembayaran berhasil", {
      description: "Transaksi telah selesai",
    });
  };

  const handleQRISConfirm = (success: boolean) => {
    setShowQRIS(false);
    if (success) {
      completePayment();
    } else {
      toast.error("Pembayaran gagal", {
        description: "Silakan coba lagi",
      });
    }
  };

  if (showQRIS) {
    return (
      <div className="min-h-screen bg-white p-4 pb-20">
        <div className="max-w-md mx-auto">
          <Card className="p-6 text-center">
            <h2 className="text-orange-600 mb-4">Scan QR Code</h2>
            <div className="bg-white p-4 rounded-lg border-2 border-orange-200 inline-block">
              <div className="w-64 h-64 bg-gray-100 flex items-center justify-center">
                <QrCode className="w-48 h-48 text-orange-500" />
              </div>
            </div>
            <p className="mt-4 text-gray-600">Total Pembayaran</p>
            <p className="text-orange-600 mt-1">
              Rp {total.toLocaleString("id-ID")}
            </p>
            <p className="text-sm text-gray-400 mt-4">
              Scan QR code ini menggunakan aplikasi e-wallet Anda
            </p>
            
            <div className="flex gap-2 mt-6">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowQRIS(false)}
              >
                Batal
              </Button>
              <Button
                className="flex-1 bg-orange-500 hover:bg-orange-600"
                onClick={() => handleQRISConfirm(true)}
              >
                Konfirmasi Pembayaran
              </Button>
            </div>
            <Button
              variant="ghost"
              className="w-full mt-2 text-red-500"
              onClick={() => handleQRISConfirm(false)}
            >
              Simulasi Gagal
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="bg-white shadow-sm sticky top-0 z-10 p-4 border-b">
        <h2 className="text-orange-600">Pembayaran</h2>
        <p className="text-gray-500 text-sm mt-1">Proses pembayaran pesanan</p>
      </div>

      <div className="p-4 space-y-4">
        <Card className="p-4">
          <h3 className="mb-3 text-gray-700">Rincian Pesanan</h3>
          <div className="space-y-2">
            {orderItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="text-sm">{item.name}</p>
                  <p className="text-xs text-gray-500">
                    {item.quantity} x Rp {item.price.toLocaleString("id-ID")}
                  </p>
                </div>
                <p className="text-sm">
                  Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                </p>
              </div>
            ))}
          </div>

          <Separator className="my-4" />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span>Rp {subtotal.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Pajak (10%)</span>
              <span>Rp {tax.toLocaleString("id-ID")}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between">
              <span className="text-gray-700">Total</span>
              <span className="text-orange-600">
                Rp {total.toLocaleString("id-ID")}
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="mb-3 text-gray-700">Metode Pembayaran</h3>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="flex items-center space-x-2 p-3 border rounded-lg hover:border-orange-300 cursor-pointer">
              <RadioGroupItem value="qris" id="qris" />
              <Label htmlFor="qris" className="flex-1 cursor-pointer flex items-center gap-2">
                <QrCode className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="text-sm">QRIS</p>
                  <p className="text-xs text-gray-500">Pembayaran dengan QR Code</p>
                </div>
              </Label>
            </div>

            <div className="flex items-center space-x-2 p-3 border rounded-lg hover:border-orange-300 cursor-pointer">
              <RadioGroupItem value="tunai" id="tunai" />
              <Label htmlFor="tunai" className="flex-1 cursor-pointer flex items-center gap-2">
                <Banknote className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm">Tunai</p>
                  <p className="text-xs text-gray-500">Pembayaran dengan uang tunai</p>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </Card>

        <Button
          onClick={handlePayment}
          className="w-full bg-orange-500 hover:bg-orange-600"
        >
          {paymentMethod === "qris" ? "Tampilkan QR Code" : "Proses Pembayaran"}
        </Button>
      </div>
    </div>
  );
}
