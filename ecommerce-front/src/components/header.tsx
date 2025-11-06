import Link from "next/link";
import { CartWidget } from "@/components/cart-widget";
import { SearchForm } from "@/components/search-form";
import { AccountWidget } from "@/components/account-widget";

export function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-5">
        <Link href="/" className="text-2xl font-extrabold text-white">
          Store
        </Link>

        <SearchForm />
      </div>

      <div className="flex items-center gap-4">
        <CartWidget />

        <div className="w-px h-4 bg-zinc-700"></div>

        <AccountWidget />
      </div>
    </div>
  );
}
