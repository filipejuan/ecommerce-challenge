"use client";

import { useAuth } from "@/context/auth-context";
import { User } from "lucide-react";
import Link from "next/link";

export function AccountWidget() {
  const { user } = useAuth();
  console.log("user", user);
  return (
    <Link
      href={user ? "/orders" : "/login"}
      className="flex items-center gap-2 hover:underline"
    >
      <span className="text-sm">{user?.name ?? "Conta"}</span>
      <User className="w-5 h-5 text-zinc-500" />
    </Link>
  );
}
