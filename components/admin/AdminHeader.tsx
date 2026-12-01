import React from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import BrandLogo, { COMPANY_NAME } from "@/components/BrandLogo";

export default function AdminHeader({ title = `Admin | ${COMPANY_NAME}` }: { title?: string }) {
    const router = useRouter();
    const path = router.pathname;

    const linkClass = (active: boolean) =>
        `rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition whitespace-nowrap ${
            active
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-200 hover:bg-slate-800 hover:text-white"
        }`;

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <header className="sticky top-0 z-40 bg-slate-900 border-b-2 border-indigo-500 text-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
                    <Link href="/admin/dashboard" className="flex items-center gap-2.5">
                        <span className="bg-white rounded-xl px-2 py-1">
                            <BrandLogo size="sm" />
                        </span>
                        <div>
                            <span className="font-extrabold text-sm sm:text-base tracking-tight block leading-none">
                                {COMPANY_NAME} Admin
                            </span>
                            <span className="text-[10px] text-indigo-300 font-medium">
                                Tempered Glass Management
                            </span>
                        </div>
                    </Link>

                    <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0">
                        <Link href="/admin/dashboard" className={linkClass(path === "/admin/dashboard")}>
                            Dashboard
                        </Link>
                        <Link
                            href="/admin/dashboard/product"
                            className={linkClass(path === "/admin/dashboard/product")}
                        >
                            Catalog
                        </Link>
                        <Link
                            href="/admin/dashboard/product/create"
                            className={linkClass(path === "/admin/dashboard/product/create")}
                        >
                            + Add Glass
                        </Link>
                        <Link
                            href="/"
                            className="rounded-full border border-sky-400/50 bg-sky-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-sky-300 hover:bg-sky-500 hover:text-white transition whitespace-nowrap"
                        >
                            Storefront &rarr;
                        </Link>
                    </nav>
                </div>
            </header>
        </>
    );
}
