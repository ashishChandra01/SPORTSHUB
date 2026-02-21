import React, { useMemo, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Import Auth Context
import {
  FaBoxOpen,
  FaTruck,
  FaCheckCircle,
  FaTimesCircle,
  FaCalendarAlt,
  FaRupeeSign,
  FaEye,
  FaFileInvoice,
  FaRedo,
  FaShoppingBag,
  FaFilter,
  FaSearch,
  FaShieldAlt, // Added for Warranty Status
  FaPlusCircle // Added for Add Warranty
} from "react-icons/fa";

const MyOrders = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth(); // Get current user

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // --- 1. Load Orders Data (Dummy Data ONLY) ---
  useEffect(() => {
    // Wait for auth to finish loading
    if (authLoading) return;

    // If no user, redirect to login
    if (!user) {
      navigate("/login");
      return;
    }

    // Simulate API fetch delay
    setTimeout(() => {
      // --- SEED DATA (Always loads this data directly) ---
      const dummyOrders = [
        {
          id: "SPH1001",
          userEmail: user.email,
          date: "Jan 15, 2024",
          status: "delivered",
          items: [
            { name: "Nike Running Shoes", quantity: 1, price: 4999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop" },
          ],
          total: 6597,
          deliveryDate: "Jan 18, 2024",
          trackingId: "TRK78901234",
          hasWarranty: true,
          warrantyStatus: "Active until Jan 15, 2025",
        },
        {
          id: "SPH1002",
          userEmail: user.email,
          date: "Jan 12, 2024",
          status: "shipped",
          items: [
            { name: "Yoga Mat Premium", quantity: 1, price: 1999, image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&h=400&fit=crop" },
          ],
          total: 3498,
          deliveryDate: "Jan 20, 2024",
          trackingId: "TRK78901235",
          hasWarranty: false,
        },
        {
          id: "SPH1003",
          userEmail: user.email,
          date: "Jan 10, 2024",
          status: "processing",
          items: [
            { name: "Football Size 5", quantity: 1, price: 1299, image: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=400&h=400&fit=crop" },
          ],
          total: 2198,
          deliveryDate: "Jan 22, 2024",
          trackingId: "TRK78901236",
          hasWarranty: true,
          warrantyStatus: "Active until July 10, 2024",
        },
      ];
      
      setOrders(dummyOrders);
      setLoading(false);
    }, 500);
  }, [user, authLoading, navigate]);

  // --- 2. Calculate Tabs ---
  const tabs = useMemo(() => {
    return [
      { id: "all", label: "All Orders", count: orders.length },
      { id: "processing", label: "Processing", count: orders.filter((o) => o.status === "processing").length },
      { id: "shipped", label: "Shipped", count: orders.filter((o) => o.status === "shipped").length },
      { id: "delivered", label: "Delivered", count: orders.filter((o) => o.status === "delivered").length },
      { id: "cancelled", label: "Cancelled", count: orders.filter((o) => o.status === "cancelled").length },
    ];
  }, [orders]);

  // --- 3. Filter Logic ---
  const filteredOrders = useMemo(() => {
    let base = activeTab === "all" ? orders : orders.filter((o) => o.status === activeTab);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      base = base.filter((o) => {
        const matchId = o.id.toLowerCase().includes(q);
        const matchProduct = o.items.some((it) => it.name.toLowerCase().includes(q));
        return matchId || matchProduct;
      });
    }
    return base;
  }, [orders, activeTab, searchQuery]);

  // --- 4. Helper: Status UI ---
  const getStatusMeta = (status) => {
    switch (status) {
      case "delivered":
        return { text: "Delivered", icon: <FaCheckCircle className="text-green-600" />, badge: "bg-green-50 text-green-700 border border-green-200" };
      case "shipped":
        return { text: "Shipped", icon: <FaTruck className="text-blue-600" />, badge: "bg-blue-50 text-blue-700 border border-blue-200" };
      case "processing":
        return { text: "Processing", icon: <FaBoxOpen className="text-orange-500" />, badge: "bg-orange-50 text-orange-700 border border-orange-200" };
      case "cancelled":
        return { text: "Cancelled", icon: <FaTimesCircle className="text-red-600" />, badge: "bg-red-50 text-red-700 border border-red-200" };
      default:
        return { text: "Unknown", icon: <FaBoxOpen className="text-gray-600" />, badge: "bg-gray-50 text-gray-700 border border-gray-200" };
    }
  };

  // --- 5. Stats Calculations ---
  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
  const deliveredCount = orders.filter((o) => o.status === "delivered").length;
  const inProgressCount = orders.filter((o) => ["processing", "shipped"].includes(o.status)).length;

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 px-4 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 sm:p-8 text-center mb-6 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 flex items-center justify-center gap-3">
            <span className="text-blue-600"><FaShoppingBag /></span> My Orders
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base max-w-2xl mx-auto">
            Track and manage all your purchases in one place
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 sm:p-5 mb-5">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative w-full lg:max-w-xl">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                placeholder="Search by Order ID or Product..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 pl-11 pr-4 py-3 text-sm outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
              />
            </div>

            {/* Buttons (Offline/Online Bill) */}
            <div className="flex flex-wrap gap-3 w-full lg:w-auto">
              <button className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 transition">
                <FaFilter /> Filter
              </button>
              <button 
                onClick={() => alert("Offline bill download functionality would go here!")}
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 transition"
              >
                <FaFileInvoice /> Offline Bill
              </button>
              <button 
                onClick={() => alert("Online bill download functionality would go here!")}
                className="flex-1 lg:flex-none inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold text-sm hover:bg-gray-50 transition"
              >
                <FaFileInvoice /> Online Bill
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-2 mb-6 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-xl font-bold text-sm border transition inline-flex items-center gap-2 ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
                  }`}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${active ? "bg-white/20 text-white" : "bg-red-500 text-white"}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-10 text-center">
            <FaBoxOpen className="text-5xl text-gray-200 mx-auto mb-4" />
            <h3 className="text-xl font-extrabold text-gray-900">No orders found</h3>
            <p className="text-gray-600 mt-2">You haven&apos;t placed any orders matching your criteria.</p>
            <Link to="/" className="inline-flex items-center justify-center gap-2 mt-5 px-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition">
              <FaShoppingBag /> Start Shopping
            </Link>
          </div>
        ) : (
          /* Orders List */
          <div className="space-y-5">
            {filteredOrders.map((order) => {
              const meta = getStatusMeta(order.status);
              return (
                <div key={order.id} className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition p-5 sm:p-6">
                  {/* Order Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-gray-100 pb-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-gray-900">Order #{order.id}</h3>
                      <p className="text-sm text-gray-600 mt-1 flex items-center gap-2"><FaCalendarAlt className="text-gray-400" /> {order.date}</p>
                    </div>
                    <div className="md:text-right">
                      <div className="flex md:justify-end items-center gap-2">
                        {meta.icon}
                        <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${meta.badge}`}>{meta.text}</span>
                      </div>
                      {order.status === "delivered" && (
                        <p className="text-xs text-gray-500 mt-2 inline-block bg-gray-50 border border-gray-100 px-3 py-1 rounded-lg">Delivered on {order.deliveryDate}</p>
                      )}
                      {order.status === "shipped" && (
                        <p className="text-xs text-gray-500 mt-2 inline-block bg-gray-50 border border-gray-100 px-3 py-1 rounded-lg">Tracking: {order.trackingId}</p>
                      )}
                    </div>
                  </div>

                  {/* Items */}
                  <div className="py-4 space-y-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-4">
                        <img src={item.image} alt={item.name} className="w-full sm:w-24 sm:h-24 h-40 rounded-xl object-cover border border-gray-100" />
                        <div className="flex-1">
                          <h4 className="font-extrabold text-gray-900 text-sm sm:text-base">{item.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-600 mt-1">Quantity: <span className="font-semibold">{item.quantity}</span></p>
                        </div>
                        <div className="flex items-center justify-between sm:flex-col sm:items-end sm:justify-center gap-2">
                          <div className="inline-flex items-center gap-1 text-gray-900 font-extrabold">
                            <FaRupeeSign className="text-gray-600" /> {item.price.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Footer */}
                  <div className="pt-4 border-t border-gray-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Total Amount</p>
                      <p className="text-2xl font-extrabold text-gray-900 flex items-center gap-2 mt-1"><FaRupeeSign className="text-gray-700" /> {order.total.toLocaleString()}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto">
                      
                      {/* Warranty Logic Buttons */}
                      {order.hasWarranty ? (
                        <button 
                          onClick={() => alert(`Warranty Status: ${order.warrantyStatus}`)} 
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-purple-50 text-purple-700 border border-purple-100 font-bold hover:bg-purple-100 transition text-sm"
                        >
                          <FaShieldAlt /> Warranty Status
                        </button>
                      ) : (
                        <button 
                          onClick={() => alert("Redirecting to Add Warranty Service...")} 
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-yellow-50 text-yellow-700 border border-yellow-100 font-bold hover:bg-yellow-100 transition text-sm"
                        >
                          <FaPlusCircle /> Add Warranty
                        </button>
                      )}

                      {order.status === "delivered" && (
                        <button onClick={() => alert("Return window open")} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 text-red-700 border border-red-100 font-bold hover:bg-red-100 transition text-sm">
                          <FaRedo /> Return/Replace
                        </button>
                      )}
                      <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition text-sm">
                        <FaEye /> View Details
                      </button>
                      <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-green-50 text-green-700 border border-green-100 font-bold hover:bg-green-100 transition text-sm">
                        <FaFileInvoice /> Invoice
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Stats Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-extrabold text-blue-600">{orders.length}</p>
            <p className="text-xs font-bold text-gray-500 uppercase mt-2">Total Orders</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-extrabold text-blue-600">₹{totalSpent.toLocaleString()}</p>
            <p className="text-xs font-bold text-gray-500 uppercase mt-2">Total Spent</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-extrabold text-blue-600">{deliveredCount}</p>
            <p className="text-xs font-bold text-gray-500 uppercase mt-2">Delivered</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5 text-center">
            <p className="text-3xl font-extrabold text-blue-600">{inProgressCount}</p>
            <p className="text-xs font-bold text-gray-500 uppercase mt-2">In Progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;