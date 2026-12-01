import Header from "@/components/Header/Header";
import Footer from "@/components/Footer";
import Sidebar from "../sidebar/Sidebar";

const Layout = ({ user, tab, title, children }: any) => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50/60 to-slate-50">
            <Header title={title} />
            <main className="flex-1 max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-4 px-4 sm:px-6 py-6 gap-6">
                <section className="md:col-span-1 bg-white p-4 rounded-2xl border border-sky-200 shadow-sm h-fit">
                    <Sidebar
                        data={{
                            ...user,
                            tab,
                        }}
                    />
                </section>
                <section className="md:col-span-3 bg-white p-4 sm:p-6 rounded-2xl border border-sky-200 shadow-sm">
                    {children}
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
