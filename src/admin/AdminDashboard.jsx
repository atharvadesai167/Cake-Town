
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Cake,
    ShoppingBag,
    LogOut,
    Plus,
    Menu,
    X,
    Moon,
    Sun,
    IndianRupee,
    ArrowUpRight,
} from "lucide-react";
import { supabase } from "../supabaseClient";

// Orange Circle Fill Status Component
function OrangeCircleFillButton({ children }) {
    return (
        <span className="group relative inline-flex cursor-default items-center justify-center overflow-hidden rounded-full border border-[#f97316] bg-[#f973162b] px-3 sm:px-4 py-2 text-xs font-medium text-[#f97316] transition-transform duration-500 hover:scale-[1.06]">
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                {children}
            </span>

            <span
                className="absolute size-40 scale-0 rounded-full bg-[#f97316] transition-transform duration-500 group-hover:scale-100"
                aria-hidden="true"
            />
        </span>
    );
}

function AdminDashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    const [darkMode, setDarkMode] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const theme = darkMode
        ? {
            page: "bg-[#171717] text-white",
            sidebar: "bg-[#202020] border-gray-700",
            card: "bg-[#242424] border-gray-700",
            muted: "text-gray-400",
            border: "border-gray-700",
            hover: "hover:bg-[#333333]",
        }
        : {
            page: "bg-[#fff8f0] text-[#593522]",
            sidebar: "bg-white border-orange-100",
            card: "bg-white border-orange-100",
            muted: "text-gray-500",
            border: "border-orange-100",
            hover: "hover:bg-orange-50",
        };

    const menuItems = [
        { name: "Overview", icon: LayoutDashboard, path: "/admin/dashboard" },
        { name: "Manage Cakes", icon: Cake, path: "/admin/cakes" },
        { name: "Orders", icon: ShoppingBag, path: "/admin/orders" },
    ];

    // Demo statistics - real data will be connected later
    const stats = [
        {
            title: "Total Cakes",
            value: "24",
            icon: Cake,
            change: "Your cake collection",
        },
        {
            title: "Total Orders",
            value: "18",
            icon: ShoppingBag,
            change: "Sample dashboard data",
        },
        {
            title: "Revenue",
            value: "₹12,500",
            icon: IndianRupee,
            change: "Placeholder amount",
        },
    ];

    // Demo recent orders
    const recentOrders = [
        {
            id: "#CT001",
            customer: "Priya Sharma",
            cake: "Chocolate Truffle",
            amount: "₹850",
            status: "Completed",
        },
        {
            id: "#CT002",
            customer: "Rahul Patil",
            cake: "Red Velvet Cake",
            amount: "₹1,200",
            status: "Pending",
        },
        {
            id: "#CT003",
            customer: "Sneha Desai",
            cake: "Butterscotch Cake",
            amount: "₹950",
            status: "Processing",
        },
    ];

    const goTo = (path) => {
        navigate(path);
        setSidebarOpen(false);
    };

    const handleLogout = async () => {
        setLoggingOut(true);

        try {
            const { error } = await supabase.auth.signOut();

            if (error) {
                console.error("Logout error:", error);
                return;
            }

            navigate("/admin", { replace: true });
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <div className={`min-h-screen w-full ${theme.page} flex`}>

            {/* MOBILE OVERLAY */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* SIDEBAR */}
            <aside
                className={`fixed md:sticky top-0 left-0 z-50 h-screen w-[min(16rem,85vw)] shrink-0 ${theme.sidebar} border-r transform transition-transform duration-300 ${
                    sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full md:translate-x-0"
                }`}
                aria-label="Admin navigation"
            >
                <div className="h-full flex flex-col p-4 sm:p-5">

                    {/* LOGO */}
                    <div className="flex items-center justify-between mb-8 sm:mb-10">
                        <div>
                            <h1 className="text-2xl font-bold text-[#a45b36]">
                                CakeTown
                            </h1>

                            <p className={`text-xs ${theme.muted}`}>
                                Admin Panel
                            </p>
                        </div>

                        <button
                            type="button"
                            className="md:hidden p-2 rounded-lg hover:bg-orange-50"
                            onClick={() => setSidebarOpen(false)}
                            aria-label="Close navigation"
                        >
                            <X size={22} />
                        </button>
                    </div>

                    <p className={`text-xs uppercase tracking-wider mb-4 ${theme.muted}`}>
                        Main Menu
                    </p>

                    {/* NAVIGATION */}
                    <nav className="space-y-2">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const active = location.pathname === item.path;

                            return (
                                <button
                                    type="button"
                                    key={item.name}
                                    onClick={() => goTo(item.path)}
                                    aria-current={active ? "page" : undefined}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition ${
                                        active
                                            ? "bg-[#8b4b2b] text-white"
                                            : `${theme.muted} ${theme.hover}`
                                    }`}
                                >
                                    <Icon size={19} />
                                    <span className="font-medium">
                                        {item.name}
                                    </span>
                                </button>
                            );
                        })}
                    </nav>

                    {/* SIDEBAR BOTTOM */}
                    <div className="mt-auto space-y-3">

                        <button
                            type="button"
                            onClick={() => setDarkMode((prev) => !prev)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${theme.hover}`}
                        >
                            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
                            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50/10 disabled:opacity-60"
                        >
                            <LogOut size={19} />
                            <span>{loggingOut ? "Logging out..." : "Logout"}</span>
                        </button>

                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 min-w-0 w-full">

                {/* HEADER */}
                <header className={`flex items-center justify-between gap-3 px-4 sm:px-5 md:px-8 py-4 sm:py-5 border-b ${theme.border}`}>

                    <div className="flex items-center gap-3 min-w-0">

                        <button
                            type="button"
                            className="md:hidden shrink-0 p-2 rounded-lg hover:bg-orange-100"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open navigation"
                            aria-expanded={sidebarOpen}
                        >
                            <Menu size={24} />
                        </button>

                        <div className="min-w-0">
                            <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                                Dashboard Overview
                            </h2>

                            <p className={`text-xs sm:text-sm ${theme.muted}`}>
                                Welcome to your CakeTown admin panel
                            </p>
                        </div>
                    </div>

                    {/* DESKTOP ADD CAKE BUTTON */}
                    <button
                        type="button"
                        onClick={() => goTo("/admin/cakes")}
                        className="hidden sm:flex shrink-0 items-center gap-2 bg-[#8b4b2b] hover:bg-[#713b22] text-white px-3 sm:px-4 py-3 rounded-xl font-medium text-sm sm:text-base"
                    >
                        <Plus size={18} />
                        Add New Cake
                    </button>
                </header>

                <div className="p-4 sm:p-5 md:p-8">

                    {/* MOBILE ADD CAKE BUTTON */}
                    <button
                        type="button"
                        onClick={() => goTo("/admin/cakes")}
                        className="sm:hidden w-full flex items-center justify-center gap-2 bg-[#8b4b2b] hover:bg-[#713b22] text-white px-4 py-3 rounded-xl mb-6"
                    >
                        <Plus size={18} />
                        Add New Cake
                    </button>

                    {/* STATISTICS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 mb-7 sm:mb-8">

                        {stats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={stat.title}
                                    className={`${theme.card} border rounded-2xl p-4 sm:p-5 shadow-sm`}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center">
                                            <Icon size={22} className="text-[#a45b36]" />
                                        </div>

                                        <ArrowUpRight size={18} className={theme.muted} />
                                    </div>

                                    <p className={`text-sm ${theme.muted}`}>
                                        {stat.title}
                                    </p>

                                    <h3 className="text-2xl font-bold mt-1">
                                        {stat.value}
                                    </h3>

                                    <p className={`text-xs mt-2 ${theme.muted}`}>
                                        {stat.change}
                                    </p>
                                </div>
                            );
                        })}

                    </div>

                    {/* RECENT ORDERS */}
                    <div className={`${theme.card} border rounded-2xl p-4 sm:p-6`}>

                        <div className="flex items-center justify-between gap-3 mb-5">
                            <h3 className="text-base sm:text-lg font-bold">
                                Recent Orders
                            </h3>

                            <button
                                type="button"
                                onClick={() => goTo("/admin/orders")}
                                className="text-sm text-[#b56a43] font-semibold whitespace-nowrap"
                            >
                                View All
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left min-w-150">

                                <thead>
                                    <tr className={`border-b ${theme.border} ${theme.muted}`}>
                                        <th className="py-3 pr-4">Order ID</th>
                                        <th className="py-3 pr-4">Customer</th>
                                        <th className="py-3 pr-4">Cake</th>
                                        <th className="py-3 pr-4">Amount</th>
                                        <th className="py-3">Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className={`border-b ${theme.border}`}
                                        >
                                            <td className="py-4 pr-4 font-semibold">
                                                {order.id}
                                            </td>

                                            <td className="py-4 pr-4">
                                                {order.customer}
                                            </td>

                                            <td className="py-4 pr-4">
                                                {order.cake}
                                            </td>

                                            <td className="py-4 pr-4">
                                                {order.amount}
                                            </td>

                                            <td className="py-4">
                                                <OrangeCircleFillButton>
                                                    {order.status}
                                                </OrangeCircleFillButton>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>

                        <p className={`text-xs mt-4 ${theme.muted}`}>
                            Demo information only. Real order data will be connected later.
                        </p>

                    </div>

                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
