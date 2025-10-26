import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { Drumstick, AlertCircle } from "lucide-react";

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "" || password === "") {
      setError("Username dan password harus diisi");
      return;
    }
    
    // Simple validation - in real app this would be backend validation
    if (username === "admin" && password === "admin") {
      setError("");
      onLoginSuccess();
    } else {
      setError("Username atau password salah");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-orange-500 p-4 rounded-full mb-4">
            <Drumstick className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-orange-600">GeprekPay</h1>
          <p className="text-gray-500 mt-1">Kasir Digital Ayam Geprek</p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-4">
          <div>
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1"
            />
          </div>

          <Button
            onClick={handleLogin}
            className="w-full bg-orange-500 hover:bg-orange-600"
          >
            Login
          </Button>

          <button className="w-full text-orange-500 hover:text-orange-600 text-sm">
            Lupa Password?
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-gray-400">
          Demo: admin / admin
        </div>
      </Card>
    </div>
  );
}
