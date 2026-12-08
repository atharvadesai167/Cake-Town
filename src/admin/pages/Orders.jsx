
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import {
    ArrowLeft,
    Search,
    ShoppingBag,
    Phone,
    CalendarDays,
    Trash2,
    Eye,
    X,
    ChevronDown,
} from "lucide-react";

// Animated status button and dropdown
function OrangeCircleFillButton({ value, options, onChange }) {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState(null);
    const buttonRef = useRef(null);

    const menuHeight = options.length * 44;
    const menuWidth = 144;

    useEffect(() => {
        if (!open) return;

        const updatePosition = () => {
            if (!buttonRef.current) return;

            const rect = buttonRef.current.getBoundingClientRect();

            const availableBelow = window.innerHeight - rect.bottom;
            const availableAbove = rect.top;

            const openAbove =
                availableBelow < menuHeight + 16 &&
                availableAbove >= menuHeight + 16;

            let top = openAbove
                ? rect.top - menuHeight - 8
                : rect.bottom + 8;

            top = Math.max(
                8,
                Math.min(top, window.innerHeight - menuHeight - 8)
            );

            // Keep dropdown inside the horizontal viewport
            const left = Math.max(
                8,
                Math.min(rect.left, window.innerWidth - menuWidth - 8)
            );

            setPosition({ left, top });
        };

        updatePosition();

        window.addEventListener("scroll", updatePosition, true);
        window.addEventListener("resize", updatePosition);

        return () => {
            window.removeEventListener("scroll", updatePosition, true);
            window.removeEventListener("resize", updatePosition);
        };
    }, [open, menuHeight]);

    return (
        <>
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setOpen((previous) => !previous)}
                aria-expanded={open}
                aria-haspopup="listbox"
                className="group relative inline-flex h-10 w-36 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-[#f97316] bg-[#f973162b] px-3 sm:px-4 text-xs font-semibold text-[#f97316] transition-transform duration-300 hover:scale-105"
            >
                <span className="relative z-10 truncate transition-colors duration-300 group-hover:text-white">
                    {value}
                </span>

                <ChevronDown
                    size={15}
                    className={`relative z-10 shrink-0 transition-all duration-300 group-hover:text-white ${
                        open ? "rotate-180" : ""
                    }`}
                />

                <span
                    className="absolute inset-0 scale-0 rounded-full bg-[#f97316] transition-transform duration-500 group-hover:scale-150"
                    aria-hidden="true"
                />
            </button>

            {open && position &&
                createPortal(
                    <>
                        <button
                            type="button"
                            aria-label="Close status menu"
                            className="fixed inset-0 z-9998 cursor-default"
                            onClick={() => setOpen(false)}
                        />

                        <div
                            role="listbox"
                            aria-label="Choose order status"
                            style={{
                                position: "fixed",
                                left: position.left,
                                top: position.top,
                                height: menuHeight,
                                width: `${menuWidth}px`,
                            }}
                            className="z-9999 overflow-hidden rounded-xl border border-orange-100 bg-white shadow-xl"
                        >
                            {options.map((status) => (
                                <button
                                    key={status}
                                    type="button"
                                    role="option"
                                    aria-selected={value === status}
                                    onClick={() => {
                                        onChange(status);
                                        setOpen(false);
                                    }}
                                    className={`flex h-11 w-full items-center px-4 text-left text-sm transition hover:bg-orange-50 ${
                                        value === status
                                            ? "bg-orange-50 font-bold text-[#f97316]"
                                            : "text-[#593522]"
                                    }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    </>,
                    document.body
                )}
        </>
    );
}

function Orders() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [selectedOrder, setSelectedOrder] = useState(null);

    // Demo orders
    const [orders, setOrders] = useState([
        {
            id: "CT001",
            customer: "Priya Sharma",
            phone: "9876543210",
            cake: "Chocolate Truffle",
            quantity: 1,
            amount: 850,
            orderDate: "2026-12-03",
            deliveryDate: "2026-12-06",
            status: "Pending",
            notes: "Happy Birthday decoration",
        },
        {
            id: "CT002",
            customer: "Rahul Patil",
            phone: "9876543211",
            cake: "Red Velvet Cake",
            quantity: 2,
            amount: 2400,
            orderDate: "2026-12-02",
            deliveryDate: "2026-12-07",
            status: "Processing",
            notes: "Please add a birthday message",
        },
        {
            id: "CT003",
            customer: "Sneha Desai",
            phone: "9876543212",
            cake: "Butterscotch Cake",
            quantity: 1,
            amount: 950,
            orderDate: "2026-12-01",
            deliveryDate: "2026-12-05",
            status: "Completed",
            notes: "Eggless cake",
        },
    ]);

    const statuses = [
        "Pending",
        "Processing",
        "Completed",
        "Cancelled",
    ];

    // Update order status
    const updateStatus = (id, status) => {
        setOrders((previous) =>
            previous.map((order) =>
                order.id === id ? { ...order, status } : order
            )
        );

        setSelectedOrder((previous) =>
            previous?.id === id
                ? { ...previous, status }
                : previous
        );
    };

    // Delete order
    const deleteOrder = (id) => {
        if (!window.confirm("Are you sure you want to delete this order?")) {
            return;
        }

        setOrders((previous) =>
            previous.filter((order) => order.id !== id)
        );

        setSelectedOrder((previous) =>
            previous?.id === id ? null : previous
        );
    };

    // Search orders
    const filteredOrders = orders.filter((order) => {
        const searchText = search.toLowerCase().trim();

        return (
            order.customer.toLowerCase().includes(searchText) ||
            order.cake.toLowerCase().includes(searchText) ||
            order.id.toLowerCase().includes(searchText) ||
            order.phone.includes(searchText)
        );
    });

    // Format dates
    const formatDate = (date) =>
        new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });

    return (
        <div className="min-h-screen w-full bg-[#fff8f0] text-[#593522]">

            {/* HEADER */}
            <header className="border-b border-orange-100 bg-white px-4 py-4 sm:px-5 sm:py-5 md:px-8">
                <div className="mx-auto max-w-7xl">

                    <button
                        type="button"
                        onClick={() => navigate("/admin/dashboard")}
                        className="mb-4 sm:mb-5 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#8b4b2b] hover:text-[#593522]"
                    >
                        <ArrowLeft size={20} />
                        Back to Dashboard
                    </button>

                    <h1 className="text-2xl font-bold sm:text-3xl">
                        Manage Orders
                    </h1>

                    <p className="mt-1 text-sm sm:text-base text-gray-500">
                        View and manage your customer cake orders.
                    </p>

                </div>
            </header>

            <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-5 sm:py-6 md:px-8 md:py-8">

                {/* STATISTICS */}
                <div className="mb-6 sm:mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">

                    <div className="rounded-2xl border border-orange-100 bg-white p-4 sm:p-5">
                        <p className="text-sm text-gray-500">
                            Total Orders
                        </p>

                        <h2 className="mt-2 text-2xl sm:text-3xl font-bold">
                            {orders.length}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-orange-100 bg-white p-4 sm:p-5">
                        <p className="text-sm text-gray-500">
                            Pending Orders
                        </p>

                        <h2 className="mt-2 text-2xl sm:text-3xl font-bold">
                            {orders.filter((o) => o.status === "Pending").length}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-orange-100 bg-white p-4 sm:p-5">
                        <p className="text-sm text-gray-500">
                            Completed Orders
                        </p>

                        <h2 className="mt-2 text-2xl sm:text-3xl font-bold">
                            {orders.filter((o) => o.status === "Completed").length}
                        </h2>
                    </div>

                </div>

                {/* SEARCH */}
                <div className="mb-6 rounded-2xl border border-orange-100 bg-white p-3 sm:p-4">
                    <div className="flex items-center gap-3">
                        <Search size={20} className="shrink-0 text-gray-400" />

                        <input
                            type="search"
                            aria-label="Search orders"
                            placeholder="Search by customer, phone, cake or order ID..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full min-w-0 bg-transparent text-sm sm:text-base text-[#593522] outline-none"
                        />
                    </div>
                </div>

                {/* ORDERS TABLE */}
                <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white">

                    <div className="border-b border-orange-100 p-4 sm:p-5">
                        <h2 className="text-base sm:text-lg font-bold">
                            All Orders ({filteredOrders.length})
                        </h2>
                    </div>

                    {filteredOrders.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-212.5 text-left text-sm">

                                <thead className="bg-orange-50 text-gray-600">
                                    <tr>
                                        <th className="p-4">Order ID</th>
                                        <th className="p-4">Customer</th>
                                        <th className="p-4">Cake</th>
                                        <th className="p-4">Amount</th>
                                        <th className="p-4">Delivery Date</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="border-t border-orange-100 hover:bg-orange-50/50"
                                        >
                                            <td className="p-4 font-bold">
                                                {order.id}
                                            </td>

                                            <td className="p-4">
                                                <p className="font-semibold">
                                                    {order.customer}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {order.phone}
                                                </p>
                                            </td>

                                            <td className="p-4">
                                                {order.cake}

                                                <p className="mt-1 text-xs text-gray-400">
                                                    Qty: {order.quantity}
                                                </p>
                                            </td>

                                            <td className="p-4 font-semibold whitespace-nowrap">
                                                ₹{order.amount.toLocaleString("en-IN")}
                                            </td>

                                            <td className="p-4 whitespace-nowrap">
                                                {formatDate(order.deliveryDate)}
                                            </td>

                                            <td className="p-4">
                                                <OrangeCircleFillButton
                                                    value={order.status}
                                                    options={statuses}
                                                    onChange={(newStatus) =>
                                                        updateStatus(order.id, newStatus)
                                                    }
                                                />
                                            </td>

                                            <td className="p-4">
                                                <div className="flex items-center gap-2">

                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedOrder(order)}
                                                        title="View order"
                                                        aria-label={`View order ${order.id}`}
                                                        className="rounded-lg bg-orange-50 p-2 text-[#8b4b2b] hover:bg-orange-100"
                                                    >
                                                        <Eye size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => deleteOrder(order.id)}
                                                        title="Delete order"
                                                        aria-label={`Delete order ${order.id}`}
                                                        className="rounded-lg bg-red-50 p-2 text-red-500 hover:bg-red-100"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>

                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    ) : (
                        <div className="p-8 sm:p-12 text-center">
                            <ShoppingBag
                                size={45}
                                className="mx-auto mb-4 text-orange-200"
                            />

                            <h3 className="text-lg font-bold">
                                No orders found
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {search
                                    ? "Try searching with another name, phone number or order ID."
                                    : "Your customer orders will appear here."}
                            </p>
                        </div>
                    )}

                </div>

                <p className="mt-8 text-center text-xs text-gray-400">
                    CakeTown Admin · Demo orders only until database integration
                </p>

            </main>

            {/* ORDER DETAILS MODAL */}
            {selectedOrder && (
                <div
                    className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-3 sm:p-4"
                    onClick={() => setSelectedOrder(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="order-modal-title"
                        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 sm:p-6 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}
                        <div className="mb-5 sm:mb-6 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                                <h2
                                    id="order-modal-title"
                                    className="text-lg sm:text-xl font-bold"
                                >
                                    Order Details
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Order #{selectedOrder.id}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedOrder(null)}
                                aria-label="Close order details"
                                className="shrink-0 rounded-lg p-2 hover:bg-orange-50"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <div className="space-y-5">

                            {/* CUSTOMER */}
                            <div>
                                <p className="mb-1 text-xs uppercase text-gray-400">
                                    Customer
                                </p>

                                <p className="font-semibold">
                                    {selectedOrder.customer}
                                </p>

                                <a
                                    href={`tel:${selectedOrder.phone}`}
                                    className="mt-1 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600"
                                >
                                    <Phone size={15} />
                                    {selectedOrder.phone}
                                </a>
                            </div>

                            {/* CAKE DETAILS */}
                            <div>
                                <p className="mb-1 text-xs uppercase text-gray-400">
                                    Cake Details
                                </p>

                                <p className="font-semibold">
                                    {selectedOrder.cake}
                                </p>

                                <p className="text-sm text-gray-500">
                                    Quantity: {selectedOrder.quantity}
                                </p>
                            </div>

                            {/* AMOUNT */}
                            <div>
                                <p className="mb-1 text-xs uppercase text-gray-400">
                                    Amount
                                </p>

                                <p className="text-xl font-bold text-[#8b4b2b]">
                                    ₹{selectedOrder.amount.toLocaleString("en-IN")}
                                </p>
                            </div>

                            {/* DATES */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <p className="mb-1 text-xs uppercase text-gray-400">
                                        Order Date
                                    </p>

                                    <p className="flex items-center gap-2 text-sm">
                                        <CalendarDays size={15} className="shrink-0" />
                                        {formatDate(selectedOrder.orderDate)}
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-1 text-xs uppercase text-gray-400">
                                        Delivery Date
                                    </p>

                                    <p className="flex items-center gap-2 text-sm">
                                        <CalendarDays size={15} className="shrink-0" />
                                        {formatDate(selectedOrder.deliveryDate)}
                                    </p>
                                </div>

                            </div>

                            {/* SPECIAL INSTRUCTIONS */}
                            <div>
                                <p className="mb-1 text-xs uppercase text-gray-400">
                                    Special Instructions
                                </p>

                                <p className="text-sm text-gray-600 wrap-break-word">
                                    {selectedOrder.notes || "No special instructions"}
                                </p>
                            </div>

                            {/* UPDATE STATUS */}
                            <div>
                                <label className="mb-2 block text-xs uppercase text-gray-400">
                                    Update Order Status
                                </label>

                                <OrangeCircleFillButton
                                    value={selectedOrder.status}
                                    options={statuses}
                                    onChange={(newStatus) =>
                                        updateStatus(selectedOrder.id, newStatus)
                                    }
                                />
                            </div>

                        </div>

                        <button
                            type="button"
                            onClick={() => setSelectedOrder(null)}
                            className="mt-7 w-full rounded-xl bg-[#8b4b2b] py-3 font-semibold text-white hover:bg-[#713b22]"
                        >
                            Close
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Orders;
