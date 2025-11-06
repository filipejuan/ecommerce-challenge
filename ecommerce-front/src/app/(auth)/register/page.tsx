"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";

export default function RegisterPage() {
  const { createAccount } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [document, setDocument] = useState("");
  const [password, setPassword] = useState("");

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    const data = { name, email, document, password };
    createAccount(data);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-zinc-900 p-8 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-white">
          Criar conta
        </h1>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-1">
              Nome
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-white focus:white focus:ring focus:ring-blue-200 outline-none"
              required
            />
          </div>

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
              CPF
            </label>
            <input
              inputMode="numeric"
              value={document}
              onChange={(e) => setDocument(e.target.value)}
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
            Cadastrar
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600">
          <span>Já tem uma conta? </span>
          <Link
            href="/login"
            className="font-medium text-emerald-600 hover:underline"
          >
            Fazer login
          </Link>
        </div>
      </div>
    </div>
  );
}
