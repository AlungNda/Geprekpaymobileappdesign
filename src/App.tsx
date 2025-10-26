import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { HomePage } from "./components/HomePage";
import { OrderPage } from "./components/OrderPage";
import { PaymentPage, Transaction } from "./components/PaymentPage";
import { ReceiptPage } from "./components/ReceiptPage";
import { StockPage } from "./components/StockPage";
import { ReportPage } from "./components/ReportPage";
import { BottomNavigation } from "./components/BottomNavigation";
import { Toaster } from "./components/ui/sonner";
import { Drumstick } from "lucide-react";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [orderItems, setOrderItems] = useState<MenuItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage("home");
  };

  const handleSaveOrder = (items: MenuItem[]) => {
    setOrderItems(items);
    setCurrentPage("payment");
  };

  const handlePaymentComplete = (transaction: Transaction) => {
    setTransactions([...transactions, transaction]);
    setOrderItems([]);
    setCurrentPage("receipt");
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  if (!isLoggedIn) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative">
      {/* Logo Header - visible on all pages except home */}
      {currentPage !== "home" && (
        <div className="bg-white shadow-sm p-3 flex items-center gap-2 border-b sticky top-0 z-40">
          <div className="bg-orange-500 p-2 rounded-full">
            <Drumstick className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-orange-600">GeprekPay</p>
            <p className="text-xs text-gray-400">Kasir Digital</p>
          </div>
        </div>
      )}

      {/* Page Content */}
      <div className="bg-white min-h-screen">
        {currentPage === "home" && (
          <HomePage
            onNavigate={handleNavigate}
            totalTransactions={transactions.length}
          />
        )}
        {currentPage === "order" && <OrderPage onSaveOrder={handleSaveOrder} />}
        {currentPage === "payment" && (
          <PaymentPage
            orderItems={orderItems}
            onPaymentComplete={handlePaymentComplete}
          />
        )}
        {currentPage === "receipt" && <ReceiptPage transactions={transactions} />}
        {currentPage === "stock" && <StockPage />}
        {currentPage === "report" && <ReportPage transactions={transactions} />}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}
