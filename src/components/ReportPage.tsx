import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { toast } from "sonner@2.0.3";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { FileText, Printer } from "lucide-react";
import { Transaction } from "./PaymentPage";

interface ReportPageProps {
  transactions: Transaction[];
}

const generateDailySales = (transactions: Transaction[]) => {
  const dailyData: { [key: string]: number } = {};
  
  transactions.forEach((transaction) => {
    const date = new Date(transaction.date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
    });
    dailyData[date] = (dailyData[date] || 0) + transaction.total;
  });

  return Object.entries(dailyData).map(([date, total]) => ({
    date,
    total,
  }));
};

export function ReportPage({ transactions }: ReportPageProps) {
  const today = new Date().toISOString().split("T")[0];
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [showReport, setShowReport] = useState(false);

  const handleGenerateReport = () => {
    if (!startDate || !endDate) {
      toast.error("Pilih periode laporan");
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      toast.error("Tanggal mulai tidak boleh lebih besar dari tanggal akhir");
      return;
    }

    setShowReport(true);
    toast.success("Laporan berhasil ditampilkan");
  };

  const handlePrintReport = () => {
    toast.success("Laporan sedang dicetak");
  };

  const dailySales = generateDailySales(transactions);
  const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);
  const totalTransactions = transactions.length;
  const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;

  return (
    <div className="pb-20">
      <div className="bg-white shadow-sm sticky top-0 z-10 p-4 border-b">
        <h2 className="text-orange-600">Laporan Penjualan</h2>
        <p className="text-gray-500 text-sm mt-1">Analisis penjualan periode tertentu</p>
      </div>

      <div className="p-4 space-y-4">
        <Card className="p-4">
          <h3 className="mb-3 text-gray-700">Pilih Periode Laporan</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <Label htmlFor="startDate">Tanggal Mulai</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="endDate">Tanggal Akhir</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          <Button
            onClick={handleGenerateReport}
            className="w-full bg-orange-500 hover:bg-orange-600"
          >
            <FileText className="w-4 h-4 mr-2" />
            Tampilkan Laporan
          </Button>
        </Card>

        {showReport && (
          <>
            <div className="grid grid-cols-3 gap-3">
              <Card className="p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Total Transaksi</p>
                <p className="text-orange-600">{totalTransactions}</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Total Pendapatan</p>
                <p className="text-orange-600 text-sm">
                  Rp {totalRevenue.toLocaleString("id-ID")}
                </p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-sm text-gray-500 mb-1">Rata-rata</p>
                <p className="text-orange-600 text-sm">
                  Rp {Math.round(averageTransaction).toLocaleString("id-ID")}
                </p>
              </Card>
            </div>

            <Card className="p-4">
              <h3 className="mb-3 text-gray-700">Grafik Penjualan Harian</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={dailySales}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value: number) => `Rp ${value.toLocaleString("id-ID")}`}
                  />
                  <Bar dataKey="total" fill="#f97316" />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-gray-700">Ringkasan Transaksi</h3>
                <Button
                  size="sm"
                  onClick={handlePrintReport}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  <Printer className="w-4 h-4 mr-2" />
                  Cetak Laporan
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>No. Transaksi</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell className="text-sm">#{transaction.id}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(transaction.date).toLocaleDateString("id-ID")}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        Rp {transaction.total.toLocaleString("id-ID")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
