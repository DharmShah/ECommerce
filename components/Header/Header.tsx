import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useDispatch, useSelector } from "react-redux";
import { openMenu } from "@/redux/slices/MenuSlice";
import { RootState } from "@/redux/store";
import BrandLogo, { COMPANY_NAME } from "@/components/BrandLogo";
import { MagnifyingGlassIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";

interface HeaderProps {
    title?: string;
    searchQuery?: string;
    onSearchChange?: (val: string) => void;
}

export default function Header({
    title = `${COMPANY_NAME} — Tempered Mobile Phone Glass`,
    searchQuery,
    onSearchChange,
}: HeaderProps) {
    const router = useRouter();
    const dispatch = useDispatch();
    const { data: session } = useSession();
    const cartItems = useSelector((state: RootState) => state.cart.cartItems || []);
    const [localSearch, setLocalSearch] = useState(searchQuery || "");

    useEffect(() => {
        if (typeof searchQuery === "string") {
            setLocalSearch(searchQuery);
        }
    }, [searchQuery]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (onSearchChange) {
            onSearchChange(localSearch);
        } else {
            router.push(localSearch.trim() ? `/?q=${encodeURIComponent(localSearch.trim())}` : "/");
        }
    };

    const handleInputChange = (val: string) => {
        setLocalSearch(val);
        if (onSearchChange) {
            onSearchChange(val);
        }
    };

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta
                    name="description"
                    content="Premium 9H Tempered Mobile Phone Glass for Apple, Samsung, OnePlus, Google Pixel, Xiaomi and more."
                />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sky-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-6">
                    {/* Left: Company Logo (opens Sidebar Drawer on click from any page) */}
                    <button
                        type="button"
                        onClick={() => dispatch(openMenu())}
                        title="Open Menu"
                        className="flex items-center gap-2 shrink-0 rounded-2xl px-2.5 py-1.5 hover:bg-sky-50 transition focus:outline-none focus:ring-2 focus:ring-sky-500"
                    >
                        <BrandLogo size="sm" />
                        <span className="hidden sm:inline font-extrabold text-base bg-gradient-to-r from-slate-900 to-sky-700 bg-clip-text text-transparent tracking-tight">
                            {COMPANY_NAME}
                        </span>
                    </button>

                    {/* Center: Search Bar (Trust Blue focus ring) */}
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex-1 max-w-xl relative flex items-center"
                    >
                        <input
                            type="text"
                            value={localSearch}
                            onChange={(e) => handleInputChange(e.target.value)}
                            placeholder="Search phone model, company, or glass type..."
                            className="w-full rounded-full border-2 border-sky-200 bg-sky-50/40 pl-4 pr-11 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-200 transition"
                        />
                        <button
                            type="submit"
                            aria-label="Search"
                            className="absolute right-1.5 p-1.5 rounded-full bg-sky-600 text-white hover:bg-sky-700 transition"
                        >
                            <MagnifyingGlassIcon className="w-4 h-4" />
                        </button>
                    </form>

                    {/* Right: Cart & Login/Signup */}
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <Link
                            href="/cart"
                            className="relative inline-flex items-center justify-center rounded-full border-2 border-sky-200 bg-sky-50/60 p-2 text-sky-800 hover:bg-sky-100 hover:border-sky-400 transition"
                            aria-label="Shopping Cart"
                        >
                            <ShoppingBagIcon className="w-5 h-5" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-orange-500 text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>

                        {session?.user ? (
                            <Link
                                href="/profile"
                                className="rounded-full bg-gradient-to-r from-sky-600 to-blue-700 text-white px-4 py-2 text-xs sm:text-sm font-semibold hover:from-sky-700 hover:to-blue-800 shadow-sm transition truncate max-w-[140px]"
                            >
                                {(session.user as any).phone || session.user.name || "Account"}
                            </Link>
                        ) : (
                            <Link
                                href="/auth/signin"
                                className="rounded-full bg-gradient-to-r from-sky-600 to-blue-700 text-white px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold hover:from-sky-700 hover:to-blue-800 shadow-sm transition"
                            >
                                login/signup
                            </Link>
                        )}
                    </div>
                </div>
            </header>
        </>
    );
}
