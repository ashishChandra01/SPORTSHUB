import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt,
  FaEdit, FaSave, FaTimes, FaShoppingBag, FaHeart, FaBoxOpen,
  FaCreditCard, FaShieldAlt, FaSignOutAlt, FaCamera, FaLock, 
  FaPlus, FaTrash, FaFileInvoice, FaWallet, FaBell, FaCheckCircle
} from "react-icons/fa";

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuth();
  const fileInputRef = useRef(null);

  // --- UI STATE ---
  const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, orders, address, payment, security
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  
  // --- FORM STATES ---
  const [personalData, setPersonalData] = useState({});
  const [passwordData, setPasswordData] = useState({ current: "", new: "", confirm: "" });
  
  // Address State
  const [addresses, setAddresses] = useState([]);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({ street: "", city: "", state: "", zip: "", default: false });

  // Payment State
  const [cards, setCards] = useState([]);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCard, setNewCard] = useState({ number: "", holder: "", expiry: "", cvv: "" });

  // Settings State
  const [notifications, setNotifications] = useState({ email: true, sms: true, promo: false });

  // --- INITIALIZATION ---
  useEffect(() => {
    if (user) {
      // 1. Load Personal Data
      setPersonalData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        dob: user.dob || "",
        avatar: user.avatar || ""
      });

      // 2. Load Addresses
      setAddresses(user.addresses || [
        { id: 1, street: "SH 50, PWD Colony", city: "Laheriasarai", state: "Bihar", zip: "846001", default: true }
      ]);

      // 3. Load Saved Cards (Mock)
      setCards(user.savedCards || [
        { id: 101, type: "Visa", number: "**** **** **** 4242", holder: user.name, expiry: "12/28" }
      ]);

      // 4. Load/Seed Orders
      const storedOrders = JSON.parse(localStorage.getItem("sportshub_orders")) || [];
      const userOrders = storedOrders.filter(o => o.userEmail === user.email);
      
      if (userOrders.length === 0) {
        // Seed dummy orders for demo if none exist
        const dummyOrders = [
          { id: "SPH1001", date: "Jan 15, 2024", status: "delivered", total: 6597, items: [{name: "Nike Shoes", qty: 1}], deliveryDate: "Jan 18, 2024" },
          { id: "SPH1002", date: "Feb 02, 2024", status: "processing", total: 1299, items: [{name: "Football", qty: 1}], deliveryDate: "Feb 10, 2024" }
        ];
        setOrders(dummyOrders);
      } else {
        setOrders(userOrders.sort((a, b) => new Date(b.date) - new Date(a.date)));
      }

    } else {
      navigate("/login");
    }
  }, [user, navigate]);

  // --- HANDLERS ---

  const handleLogout = () => {
    if(window.confirm("Are you sure you want to logout?")) {
      logout();
      navigate("/");
    }
  };

  // Profile Update
  const handleSavePersonal = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      updateProfile({ ...personalData });
      setLoading(false);
      alert("Profile details updated!");
    }, 800);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPersonalData(prev => ({ ...prev, avatar: reader.result }));
        updateProfile({ avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Address Handlers
  const handleAddAddress = (e) => {
    e.preventDefault();
    const addressObj = { ...newAddress, id: Date.now() };
    let updatedAddresses = [...addresses];
    if (addressObj.default || updatedAddresses.length === 0) {
      updatedAddresses = updatedAddresses.map(a => ({ ...a, default: false }));
      addressObj.default = true;
    }
    updatedAddresses.push(addressObj);
    setAddresses(updatedAddresses);
    updateProfile({ addresses: updatedAddresses });
    setIsAddingAddress(false);
    setNewAddress({ street: "", city: "", state: "", zip: "", default: false });
  };

  const handleDeleteAddress = (id) => {
    const updated = addresses.filter(a => a.id !== id);
    setAddresses(updated);
    updateProfile({ addresses: updated });
  };

  // Card Handlers
  const handleAddCard = (e) => {
    e.preventDefault();
    const cardObj = { 
      id: Date.now(), 
      type: "MasterCard", // Mock type detection
      number: `**** **** **** ${newCard.number.slice(-4)}`, 
      holder: newCard.holder, 
      expiry: newCard.expiry 
    };
    const updatedCards = [...cards, cardObj];
    setCards(updatedCards);
    updateProfile({ savedCards: updatedCards });
    setIsAddingCard(false);
    setNewCard({ number: "", holder: "", expiry: "", cvv: "" });
  };

  const handleDeleteCard = (id) => {
    const updated = cards.filter(c => c.id !== id);
    setCards(updated);
    updateProfile({ savedCards: updated });
  };

  // Invoice Generator (Functional Mock)
  const generateInvoice = (order) => {
    const invoiceContent = `
      <html>
        <head><title>Invoice #${order.id}</title></head>
        <body style="font-family: sans-serif; padding: 20px;">
          <h1 style="color: #2563eb;">SportsHub Invoice</h1>
          <hr/>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Date:</strong> ${order.date}</p>
          <p><strong>Customer:</strong> ${user.name}</p>
          <p><strong>Status:</strong> ${order.status.toUpperCase()}</p>
          <br/>
          <table style="width: 100%; text-align: left; border-collapse: collapse;">
            <thead>
              <tr style="background: #f3f4f6;">
                <th style="padding: 10px;">Item</th>
                <th style="padding: 10px;">Qty</th>
                <th style="padding: 10px;">Price</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map(item => `
                <tr>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.name}</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.quantity || item.qty || 1}</td>
                  <td style="padding: 10px; border-bottom: 1px solid #eee;">₹${(order.total / (order.items.length || 1)).toFixed(0)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <br/>
          <h3>Total Paid: ₹${order.total.toLocaleString()}</h3>
          <p style="color: green;">Paid via Credit Card</p>
          <br/>
          <button onclick="window.print()">Print Invoice</button>
        </body>
      </html>
    `;
    const win = window.open("", "_blank");
    win.document.write(invoiceContent);
    win.document.close();
  };

  if (!user) return null;

  // --- RENDER HELPERS ---
  const inputClass = "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 transition";
  const labelClass = "text-xs font-bold text-gray-500 uppercase tracking-wide mb-1 block";

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
            <p className="text-gray-500 text-sm">Manage your account, orders, and preferences.</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
             <div className="bg-blue-50 p-2 rounded-full text-blue-600"><FaWallet /></div>
             <div>
                <p className="text-xs text-gray-500 font-bold uppercase">Wallet Balance</p>
                <p className="text-lg font-extrabold text-gray-900">₹450.00</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* --- SIDEBAR NAV --- */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
              <div className="p-6 text-center border-b border-gray-100 bg-gradient-to-b from-blue-50 to-white">
                <div className="relative w-24 h-24 mx-auto mb-3 group">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md">
                    <img src={personalData.avatar || "https://via.placeholder.com/150"} alt="Profile" className="w-full h-full object-cover" />
                  </div>
                  <button onClick={() => fileInputRef.current.click()} className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition">
                    <FaCamera size={12} />
                  </button>
                  <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*"/>
                </div>
                <h2 className="font-bold text-gray-900 text-lg">{user.name}</h2>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              
              <div className="p-2 space-y-1">
                {[
                  { id: "dashboard", label: "Dashboard", icon: <FaBoxOpen /> },
                  { id: "orders", label: "Order History", icon: <FaShoppingBag /> },
                  { id: "address", label: "Addresses", icon: <FaMapMarkerAlt /> },
                  { id: "payment", label: "Payment Methods", icon: <FaCreditCard /> },
                  { id: "security", label: "Settings & Security", icon: <FaLock /> },
                ].map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${activeTab === item.id ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-50"}`}
                  >
                    <span className={activeTab === item.id ? "text-white" : "text-gray-400"}>{item.icon}</span> {item.label}
                  </button>
                ))}
                <div className="my-2 border-t border-gray-100"></div>
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition">
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </div>
          </div>

          {/* --- MAIN CONTENT --- */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* 1. DASHBOARD / PERSONAL INFO */}
            {activeTab === "dashboard" && (
              <div className="space-y-6 animate-fadeIn">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-gray-500 text-xs font-bold uppercase">Total Orders</p>
                      <p className="text-2xl font-bold text-blue-600 mt-1">{orders.length}</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-gray-500 text-xs font-bold uppercase">Wishlist</p>
                      <p className="text-2xl font-bold text-pink-500 mt-1">{user.wishlist || 0}</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-gray-500 text-xs font-bold uppercase">Coupons</p>
                      <p className="text-2xl font-bold text-green-500 mt-1">2</p>
                   </div>
                   <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                      <p className="text-gray-500 text-xs font-bold uppercase">Membership</p>
                      <p className="text-2xl font-bold text-purple-600 mt-1">Gold</p>
                   </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                  <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><FaEdit className="text-blue-600" /> Personal Information</h3>
                  <form onSubmit={handleSavePersonal}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div><label className={labelClass}>Full Name</label><input className={inputClass} type="text" value={personalData.name} onChange={(e) => setPersonalData({...personalData, name: e.target.value})} /></div>
                      <div><label className={labelClass}>Email</label><input className={`${inputClass} bg-gray-100 cursor-not-allowed`} type="email" value={personalData.email} disabled /></div>
                      <div><label className={labelClass}>Phone</label><input className={inputClass} type="tel" value={personalData.phone} onChange={(e) => setPersonalData({...personalData, phone: e.target.value})} /></div>
                      <div><label className={labelClass}>DOB</label><input className={inputClass} type="date" value={personalData.dob} onChange={(e) => setPersonalData({...personalData, dob: e.target.value})} /></div>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button disabled={loading} className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition disabled:opacity-70">{loading ? "Saving..." : "Save Changes"}</button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* 2. ORDERS HISTORY */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><FaShoppingBag className="text-blue-600"/> Order History</h3>
                {orders.length === 0 ? (
                   <div className="text-center py-10"><p className="text-gray-500">No orders found.</p></div>
                ) : (
                   <div className="space-y-4">
                      {orders.map(order => (
                         <div key={order.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition">
                            <div className="flex flex-col md:flex-row justify-between gap-4 mb-4 pb-4 border-b border-gray-100">
                               <div>
                                  <p className="font-bold text-gray-900">Order #{order.id}</p>
                                  <p className="text-xs text-gray-500">Placed on {order.date}</p>
                               </div>
                               <div className="text-right">
                                  <p className="font-bold text-blue-600">₹{order.total.toLocaleString()}</p>
                                  <span className={`text-xs px-2 py-1 rounded-full font-bold uppercase ${order.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{order.status}</span>
                               </div>
                            </div>
                            <div className="flex justify-between items-center">
                               <div className="text-sm text-gray-600">{order.items.length} Items • Delivery: {order.deliveryDate || 'Pending'}</div>
                               <button onClick={() => generateInvoice(order)} className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition border border-blue-200">
                                  <FaFileInvoice /> Invoice
                               </button>
                            </div>
                         </div>
                      ))}
                   </div>
                )}
              </div>
            )}

            {/* 3. ADDRESSES */}
            {activeTab === "address" && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2"><FaMapMarkerAlt className="text-blue-600"/> Saved Addresses</h3>
                  <button onClick={() => setIsAddingAddress(!isAddingAddress)} className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100 transition flex items-center gap-2">
                    {isAddingAddress ? <><FaTimes /> Cancel</> : <><FaPlus /> Add New</>}
                  </button>
                </div>

                {isAddingAddress && (
                  <form onSubmit={handleAddAddress} className="mb-8 bg-gray-50 p-5 rounded-xl border border-blue-100">
                    <h4 className="text-sm font-bold text-gray-800 mb-4">New Address Details</h4>
                    <div className="grid grid-cols-1 gap-3 mb-3">
                      <input required className={inputClass} placeholder="Street Address / Flat No." value={newAddress.street} onChange={(e) => setNewAddress({...newAddress, street: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <input required className={inputClass} placeholder="City" value={newAddress.city} onChange={(e) => setNewAddress({...newAddress, city: e.target.value})} />
                      <input required className={inputClass} placeholder="State" value={newAddress.state} onChange={(e) => setNewAddress({...newAddress, state: e.target.value})} />
                      <input required className={inputClass} placeholder="Zip Code" value={newAddress.zip} onChange={(e) => setNewAddress({...newAddress, zip: e.target.value})} />
                    </div>
                    <div className="flex justify-between items-center">
                       <label className="flex items-center gap-2 text-sm text-gray-700 font-medium cursor-pointer"><input type="checkbox" checked={newAddress.default} onChange={(e) => setNewAddress({...newAddress, default: e.target.checked})} className="w-4 h-4 text-blue-600 rounded"/> Make Default</label>
                       <button className="bg-blue-600 text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-blue-700">Save Address</button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div key={addr.id} className={`relative p-5 rounded-xl border-2 transition ${addr.default ? "border-blue-500 bg-blue-50/20" : "border-gray-100 hover:border-blue-200"}`}>
                      {addr.default && <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg">DEFAULT</span>}
                      <p className="font-bold text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-600 mt-1">{addr.street}</p>
                      <p className="text-sm text-gray-600">{addr.city}, {addr.state} - {addr.zip}</p>
                      <button onClick={() => handleDeleteAddress(addr.id)} className="mt-4 text-xs font-bold text-red-500 hover:bg-red-50 px-2 py-1 rounded flex items-center gap-1 w-fit"><FaTrash /> Remove</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. PAYMENT METHODS */}
            {activeTab === "payment" && (
               <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
                  <div className="flex justify-between items-center mb-6">
                     <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2"><FaCreditCard className="text-blue-600"/> Saved Cards</h3>
                     <button onClick={() => setIsAddingCard(!isAddingCard)} className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100 transition flex items-center gap-2">
                        {isAddingCard ? <><FaTimes /> Cancel</> : <><FaPlus /> Add Card</>}
                     </button>
                  </div>

                  {isAddingCard && (
                     <form onSubmit={handleAddCard} className="mb-8 bg-gray-50 p-5 rounded-xl border border-blue-100">
                        <div className="grid grid-cols-1 gap-4 mb-4">
                           <input required className={inputClass} placeholder="Card Number" maxLength={19} value={newCard.number} onChange={(e) => setNewCard({...newCard, number: e.target.value})} />
                           <input required className={inputClass} placeholder="Card Holder Name" value={newCard.holder} onChange={(e) => setNewCard({...newCard, holder: e.target.value})} />
                           <div className="grid grid-cols-2 gap-4">
                              <input required className={inputClass} placeholder="Expiry (MM/YY)" maxLength={5} value={newCard.expiry} onChange={(e) => setNewCard({...newCard, expiry: e.target.value})} />
                              <input required className={inputClass} type="password" placeholder="CVV" maxLength={3} value={newCard.cvv} onChange={(e) => setNewCard({...newCard, cvv: e.target.value})} />
                           </div>
                        </div>
                        <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700">Save Card</button>
                     </form>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {cards.map(card => (
                        <div key={card.id} className="bg-gradient-to-br from-slate-800 to-slate-900 text-white p-5 rounded-2xl relative shadow-lg">
                           <div className="flex justify-between items-start mb-6">
                              <div className="text-xs opacity-75 uppercase tracking-widest">{card.type}</div>
                              <button onClick={() => handleDeleteCard(card.id)} className="text-white/50 hover:text-red-400"><FaTrash size={12}/></button>
                           </div>
                           <p className="text-xl font-mono tracking-widest mb-4">{card.number}</p>
                           <div className="flex justify-between items-end">
                              <div>
                                 <p className="text-[10px] opacity-50 uppercase">Card Holder</p>
                                 <p className="font-medium text-sm">{card.holder}</p>
                              </div>
                              <div>
                                 <p className="text-[10px] opacity-50 uppercase">Expires</p>
                                 <p className="font-medium text-sm">{card.expiry}</p>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            )}

            {/* 5. SECURITY & SETTINGS */}
            {activeTab === "security" && (
              <div className="space-y-6 animate-fadeIn">
                 {/* Password */}
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><FaLock className="text-blue-600"/> Change Password</h3>
                    <form onSubmit={(e) => { e.preventDefault(); alert("Password updated!"); }} className="max-w-md space-y-4">
                       <div><label className={labelClass}>Current Password</label><input type="password" className={inputClass} /></div>
                       <div><label className={labelClass}>New Password</label><input type="password" className={inputClass} /></div>
                       <button className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-700">Update Password</button>
                    </form>
                 </div>

                 {/* Notifications */}
                 <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2"><FaBell className="text-blue-600"/> Notifications</h3>
                    <div className="space-y-4">
                       <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div><p className="font-bold text-gray-800">Email Notifications</p><p className="text-xs text-gray-500">Receive order updates via email</p></div>
                          <input type="checkbox" checked={notifications.email} onChange={() => setNotifications({...notifications, email: !notifications.email})} className="w-5 h-5 text-blue-600 rounded" />
                       </div>
                       <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div><p className="font-bold text-gray-800">SMS Notifications</p><p className="text-xs text-gray-500">Receive delivery updates via SMS</p></div>
                          <input type="checkbox" checked={notifications.sms} onChange={() => setNotifications({...notifications, sms: !notifications.sms})} className="w-5 h-5 text-blue-600 rounded" />
                       </div>
                    </div>
                 </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;