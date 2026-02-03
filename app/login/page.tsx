"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate server delay
    await new Promise((res) => setTimeout(res, 800));

    if (email === "kingtgodo@gmail.com" && password === "King@2001") {
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md border border-gray-200 shadow-md rounded-2xl overflow-hidden">
        
        {/* Header */}
        <CardHeader className="space-y-2 text-center px-6 pt-6">
          <CardTitle className="text-3xl font-semibold tracking-tight text-green-700">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-sm text-gray-500">
            Sign in to your FARMIT dashboard
          </CardDescription>
        </CardHeader>

        {/* Form */}
        <CardContent className="px-6">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <Input
                type="email"
                placeholder="kingtgodo@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
                required
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 text-center">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-medium text-sm transition-colors duration-200"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          {/* Forgot password */}
          <div className="flex justify-end mt-3">
            <Link
              href="#"
              className="text-sm text-green-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </CardContent>

        {/* Footer */}
        <CardFooter className="flex justify-center text-xs text-gray-400 py-4">
          © {new Date().getFullYear()} FARMIT • Smart Agriculture Platform
        </CardFooter>
      </Card>
    </main>
  );
}
