"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";

export default function LoginPage() {
  const { authenticate } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    authenticate(email, password);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-zinc-900 p-8 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-white">
          Entrar
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-white focus:border-white focus:ring focus:ring-blue-200 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-white focus:border-white focus:ring focus:ring-blue-200 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-8 w-full flex h-12 items-center justify-center rounded-full bg-emerald-600 font-semibold text-white hover:bg-emerald-500 cursor-pointer"
          >
            Entrar
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-300">
          <span>Não tem uma conta? </span>
          <Link
            href="/register"
            className="font-medium text-emerald-600 hover:underline"
          >
            Criar conta
          </Link>
        </div>
      </div>
    </div>
  );
}
