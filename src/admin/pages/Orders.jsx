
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

// Same-sized animated status button and dropdown
function OrangeCircleFillButton({ value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(null);
  const buttonRef = useRef(null);

  const menuHeight = options.length * 44;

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

      // Keep the menu within the viewport
      top = Math.max(8, Math.min(top, window.innerHeight - menuHeight - 8));

      setPosition({
        left: rect.left,
        top,
      });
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
        className="group relative inline-flex h-10 w-36 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-[#f97316] bg-[#f973162b] px-4 text-xs font-semibold text-[#f97316] transition-transform duration-300 hover:scale-105"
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

      {open &&
        position &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close status menu"
              className="fixed inset-0 z-9998 cursor-default"
              onClick={() => setOpen(false)}
            />

            <div
              style={{
                position: "fixed",
                left: position.left,
                top: position.top,
                height: menuHeight,
                width: "144px",
              }}
              className="z-9999 overflow-hidden rounded-xl border border-orange-100 bg-white shadow-xl"
            >
              {options.map((status) => (
                <button
                  key={status}
                  type="button"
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

  // Update status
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
    if (window.confirm("Are you sure you want to delete this order?")) {
      setOrders((previous) =>
        previous.filter((order) => order.id !== id)
      );

      setSelectedOrder(null);
    }
  };

  // Search orders
  const filteredOrders = orders.filter((order) => {
    const searchText = search.toLowerCase();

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
    <div className="min-h-screen bg-[#fff8f0] text-[#593522]">

      {/* Header */}
      <header className="border-b border-orange-100 bg-white px-5 py-5 md:px-8">
        <div className="mx-auto max-w-7xl">

          <button
            onClick={() => navigate("/admin/dashboard")}
            className="mb-5 inline-flex items-center gap-2 font-semibold text-[#8b4b2b] hover:text-[#593522]"
          >
            <ArrowLeft size={21} />
            Back to Dashboard
          </button>

          <h1 className="text-2xl font-bold md:text-3xl">
            Manage Orders
          </h1>

          <p className="mt-1 text-gray-500">
            View and manage your customer cake orders.
          </p>

        </div>
      </header>

      <main className="mx-auto max-w-7xl p-5 md:p-8">

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

          <div className="rounded-2xl border border-orange-100 bg-white p-5">
            <p className="text-sm text-gray-500">Total Orders</p>
            <h2 className="mt-2 text-3xl font-bold">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5">
            <p className="text-sm text-gray-500">Pending Orders</p>
            <h2 className="mt-2 text-3xl font-bold">
              {orders.filter((o) => o.status === "Pending").length}
            </h2>
          </div>

          <div className="rounded-2xl border border-orange-100 bg-white p-5">
            <p className="text-sm text-gray-500">Completed Orders</p>
            <h2 className="mt-2 text-3xl font-bold">
              {orders.filter((o) => o.status === "Completed").length}
            </h2>
          </div>

        </div>

        {/* Search */}
        <div className="mb-6 rounded-2xl border border-orange-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <Search size={20} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search by customer, phone, cake or order ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-[#593522] outline-none"
            />
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white">

          <div className="border-b border-orange-100 p-5">
            <h2 className="text-lg font-bold">
              All Orders ({filteredOrders.length})
            </h2>
          </div>

          {filteredOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-250 text-left text-sm">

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

                      <td className="p-4 font-semibold">
                        ₹{order.amount.toLocaleString("en-IN")}
                      </td>

                      <td className="p-4">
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
                            onClick={() => setSelectedOrder(order)}
                            title="View order"
                            className="rounded-lg bg-orange-50 p-2 text-[#8b4b2b] hover:bg-orange-100"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() => deleteOrder(order.id)}
                            title="Delete order"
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
            <div className="p-12 text-center">
              <ShoppingBag
                size={45}
                className="mx-auto mb-4 text-orange-200"
              />

              <h3 className="text-lg font-bold">
                No orders found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Your customer orders will appear here.
              </p>
            </div>
          )}

        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          CakeTown Admin · Demo orders only until database integration
        </p>

      </main>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  Order Details
                </h2>
                <p className="text-sm text-gray-500">
                  Order #{selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 hover:bg-orange-50"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-5">

              <div>
                <p className="mb-1 text-xs uppercase text-gray-400">
                  Customer
                </p>
                <p className="font-semibold">
                  {selectedOrder.customer}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                  <Phone size={15} />
                  {selectedOrder.phone}
                </p>
              </div>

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

              <div>
                <p className="mb-1 text-xs uppercase text-gray-400">
                  Amount
                </p>
                <p className="text-xl font-bold text-[#8b4b2b]">
                  ₹{selectedOrder.amount.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div>
                  <p className="mb-1 text-xs uppercase text-gray-400">
                    Order Date
                  </p>
                  <p className="flex items-center gap-2 text-sm">
                    <CalendarDays size={15} />
                    {formatDate(selectedOrder.orderDate)}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-xs uppercase text-gray-400">
                    Delivery Date
                  </p>
                  <p className="flex items-center gap-2 text-sm">
                    <CalendarDays size={15} />
                    {formatDate(selectedOrder.deliveryDate)}
                  </p>
                </div>

              </div>

              <div>
                <p className="mb-1 text-xs uppercase text-gray-400">
                  Special Instructions
                </p>
                <p className="text-sm text-gray-600">
                  {selectedOrder.notes || "No special instructions"}
                </p>
              </div>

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
