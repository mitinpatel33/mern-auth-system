import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 bg-gradient-to-br from-gray-900 to-black min-h-screen">
                <Navbar />
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}