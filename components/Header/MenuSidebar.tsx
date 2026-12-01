import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSession, signOut } from "next-auth/react";
import { useDispatch, useSelector } from "react-redux";
import { closeMenu, selectMenu } from "@/redux/slices/MenuSlice";
import BrandLogo from "@/components/BrandLogo";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function MenuSideBar() {
    const dispatch = useDispatch();
    const router = useRouter();
    const isOpen = useSelector(selectMenu);
    const { data: session } = useSession();

    if (!isOpen) return null;

    const handleClose = () => dispatch(closeMenu());

    const handleLogout = async () => {
        handleClose();
        if (session) {
            await signOut({ callbackUrl: "/" });
        } else {
            router.push("/auth/signin");
        }
    };

    const navItemClass =
        "block w-full rounded-full border-2 border-sky-200 bg-white px-5 py-2.5 text-left text-sm font-semibold text-slate-800 hover:border-sky-600 hover:bg-sky-600 hover:text-white transition";

    return (
        <div className="fixed inset-0 z-50 flex">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
                onClick={handleClose}
            />

            {/* Left Sidebar Drawer matching sketch with Color Therapy */}
            <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-gradient-to-b from-white via-sky-50/40 to-white border-r-2 border-sky-200 flex flex-col justify-between p-6 shadow-2xl">
                <div>
                    <div className="flex items-center justify-between mb-8">
                        <Link
                            href="/"
                            onClick={handleClose}
                            className="flex items-center"
                        >
                            <BrandLogo size="md" showName />
                        </Link>
                        <button
                            type="button"
                            onClick={handleClose}
                            aria-label="Close sidebar"
                            className="p-1.5 rounded-full border border-sky-200 text-slate-600 hover:bg-sky-100 hover:text-sky-900 transition"
                        >
                            <XMarkIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Prefetched Link Pills */}
                    <nav className="space-y-3">
                        <Link href="/" onClick={handleClose} className={navItemClass}>
                            Home
                        </Link>
                        <Link
                            href={session ? "/profile" : "/auth/signin"}
                            onClick={handleClose}
                            className={navItemClass}
                        >
                            Account
                        </Link>
                        <Link
                            href={session ? "/profile/orders" : "/auth/signin"}
                            onClick={handleClose}
                            className={navItemClass}
                        >
                            My Orders
                        </Link>
                        <Link
                            href="/profile/address"
                            onClick={handleClose}
                            className={navItemClass}
                        >
                            Settings
                        </Link>
                    </nav>
                </div>

                {/* Bottom Logout pill button */}
                <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full rounded-full border-2 border-rose-200 bg-rose-50 px-5 py-2.5 text-center text-sm font-bold text-rose-700 hover:bg-rose-600 hover:border-rose-600 hover:text-white transition"
                >
                    {session ? "Logout" : "Login / Signup"}
                </button>
            </aside>
        </div>
    );
}
