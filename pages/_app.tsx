import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import { useEffect, useState } from "react";
import Router from "next/router";
import { Provider } from "react-redux";
import { persistor, store } from "../redux/store";
import { PersistGate } from "redux-persist/integration/react";
import { SessionProvider } from "next-auth/react";
import MenuSideBar from "@/components/Header/MenuSidebar";

const inter = Inter({ subsets: ["latin"] });

function GlobalRouteLoader() {
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const start = () => setLoading(true);
        const end = () => setLoading(false);

        Router.events.on("routeChangeStart", start);
        Router.events.on("routeChangeComplete", end);
        Router.events.on("routeChangeError", end);

        return () => {
            Router.events.off("routeChangeStart", start);
            Router.events.off("routeChangeComplete", end);
            Router.events.off("routeChangeError", end);
        };
    }, []);

    if (!loading) return null;

    return (
        <>
            {/* Top animated progress bar */}
            <div className="fixed top-0 left-0 right-0 z-[9999] h-1 bg-sky-100 overflow-hidden">
                <div className="h-full w-1/2 bg-gradient-to-r from-sky-500 via-blue-600 to-orange-500 animate-pulse" />
            </div>
            {/* Subtle centered glass spinner */}
            <div className="fixed inset-0 z-[9998] bg-white/60 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
                <div className="bg-white border border-sky-200 rounded-2xl px-5 py-3.5 shadow-lg flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full border-2 border-sky-600 border-t-transparent animate-spin" />
                    <span className="text-xs font-bold text-sky-900 tracking-wide">
                        Loading...
                    </span>
                </div>
            </div>
        </>
    );
}

export default function App({
    Component,
    pageProps: { session, ...pageProps },
}: AppProps) {
    return (
        <SessionProvider session={session}>
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <div className={`${inter.className} min-h-screen overflow-x-hidden`}>
                        <GlobalRouteLoader />
                        <Component {...pageProps} />
                        <MenuSideBar />
                    </div>
                </PersistGate>
            </Provider>
        </SessionProvider>
    );
}
