import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { toast } from "sonner@2.0.3";
import { FileText, Printer, Eye, Drumstick } from "lucide-react";
import { Transaction } from "./PaymentPage";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface ReceiptPageProps {
  transactions: Transaction[];
}

export function ReceiptPage({ transactions }: ReceiptPageProps) {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const handleViewReceipt = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setShowReceipt(true);
  };

  const handlePrintReceipt = (transaction: Transaction) => {
    toast.success("Struk fisik sedang dicetak", {
      description: `Transaksi #${transaction.id}`,
    });
  };

  return (
    <div className="pb-20">
      <div className="bg-white shadow-sm sticky top-0 z-10 p-4 border-b">
        <h2 className="text-orange-600">Cetak Struk</h2>
        <p className="text-gray-500 text-sm mt-1">Riwayat transaksi selesai</p>
      </div>

      <div className="p-4 space-y-3">
        {transactions.length === 0 ? (
          <Card className="p-8 text-center">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">Belum ada transaksi</p>
          </Card>
        ) : (
          transactions.map((transaction) => (
            <Card key={transaction.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-sm text-gray-500">#{transaction.id}</p>
                  <p className="text-xs text-gray-400 mt-1">{transaction.date}</p>
                </div>
                <Badge
                  variant="default"
                  className="bg-green-500 hover:bg-green-600"
                >
                  {transaction.status}
                </Badge>
              </div>

              <Separator className="my-3" />

              <div className="space-y-2 mb-3">
                {transaction.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.quantity}x {item.name}
                    </span>
                    <span>
                      Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="my-3" />

              <div className="flex justify-between mb-3">
                <span className="text-gray-700">Total</span>
                <span className="text-orange-600">
                  Rp {transaction.total.toLocaleString("id-ID")}
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleViewReceipt(transaction)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Tampilkan Struk Digital
                </Button>
                <Button
                  className="flex-1 bg-orange-500 hover:bg-orange-600"
                  onClick={() => handlePrintReceipt(transaction)}
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Cetak Struk Fisik
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Struk Digital</DialogTitle>
          </DialogHeader>
          
          {selectedTransaction && (
            <div className="bg-white p-4 border-2 border-dashed border-gray-300 rounded-lg">
              <div className="text-center mb-4">
                <div className="bg-orange-500 p-3 rounded-full inline-block mb-2">
                  <Drumstick className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-orange-600">GeprekPay</h3>
                <p className="text-xs text-gray-500 mt-1">Kasir Digital Ayam Geprek</p>
              </div>

              <Separator className="my-3" />

              <div className="space-y-1 text-xs mb-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">No. Transaksi</span>
                  <span>#{selectedTransaction.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tanggal</span>
                  <span>{selectedTransaction.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Metode Pembayaran</span>
                  <span>{selectedTransaction.paymentMethod}</span>
                </div>
              </div>

              <Separator className="my-3" />

              <div className="space-y-2 mb-3 text-xs">
                {selectedTransaction.items.map((item) => (
                  <div key={item.id}>
                    <div className="flex justify-between">
                      <span>{item.name}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>  {item.quantity} x Rp {item.price.toLocaleString("id-ID")}</span>
                      <span>
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-3" />

              <div className="flex justify-between">
                <span>Total</span>
                <span className="text-orange-600">
                  Rp {selectedTransaction.total.toLocaleString("id-ID")}
                </span>
              </div>

              <div className="text-center mt-4 text-xs text-gray-500">
                Terima kasih atas kunjungan Anda!
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
