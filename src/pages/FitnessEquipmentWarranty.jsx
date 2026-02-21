import React, { useState } from "react";
import { 
  FaCircle, 
  FaPlusCircle, 
  FaTools, 
  FaTimes, 
  FaUpload, 
  FaCheckCircle, 
  FaFileAlt 
} from "react-icons/fa";

const FitnessEquipmentWarranty = () => {
  // --- MOCK DATA: Eligible Purchased Products (Now 9 items) ---
  const [products] = useState([
    {
      id: "PRD-101",
      name: "ProMax Motorized Treadmill",
      purchaseDate: "Oct 15, 2024",
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=400&q=80",
      hasActiveWarranty: true,
      warrantyExpiry: "Oct 15, 2026"
    },
    {
      id: "PRD-102",
      name: "SpinX Indoor Cycling Bike",
      purchaseDate: "Jan 10, 2023",
      image: "https://images.unsplash.com/photo-1517838503506-3b561768809d?auto=format&fit=crop&w=400&q=80",
      hasActiveWarranty: false,
      warrantyExpiry: "Jan 10, 2024"
    },
    {
      id: "PRD-103",
      name: "AeroFit Elliptical Cross Trainer",
      purchaseDate: "Feb 02, 2025",
      image: "https://images.unsplash.com/photo-1598136490941-30d885318abd?auto=format&fit=crop&w=400&q=80",
      hasActiveWarranty: true,
      warrantyExpiry: "Feb 02, 2027"
    },

    {
      id: "PRD-105",
      name: "HexRubber Dumbbell Set (20kg)",
      purchaseDate: "Nov 05, 2023",
      image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=400&q=80",
      hasActiveWarranty: false,
      warrantyExpiry: "Nov 05, 2024"
    },
    {
      id: "PRD-106",
      name: "ProGrip Yoga Mat Premium",
      purchaseDate: "Jul 20, 2024",
      image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=400&q=80",
      hasActiveWarranty: false,
      warrantyExpiry: "Jul 20, 2025"
    },
    {
      id: "PRD-107",
      name: "Titanium Multi-Gym Station",
      purchaseDate: "Jan 05, 2026",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80",
      hasActiveWarranty: true,
      warrantyExpiry: "Jan 05, 2029"
    },

    {
      id: "PRD-109",
      name: "CoreFlex Adjustable Bench",
      purchaseDate: "Feb 10, 2026",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=400&q=80",
      hasActiveWarranty: true,
      warrantyExpiry: "Feb 10, 2028"
    }
  ]);

  // --- STATE MANAGEMENT ---
  const [serviceRequests, setServiceRequests] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    problemDescription: "",
    contactNumber: "",
    address: "",
    imageFileName: ""
  });

  // --- HANDLERS ---
  const openClaimModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeClaimModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
    setFormData({ problemDescription: "", contactNumber: "", address: "", imageFileName: "" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e) => {
    if (e.target.files.length > 0) {
      setFormData(prev => ({ ...prev, imageFileName: e.target.files[0].name }));
    }
  };

  const submitWarrantyClaim = (e) => {
    e.preventDefault();
    
    // Safety check: ensure a product is selected
    if (!selectedProduct) return;

    // Generate mock Service Request ID and Report Date
    const newRequestId = `SRQ-${Math.floor(100000 + Math.random() * 900000)}`;
    const requestDate = new Date().toLocaleDateString();

    const newRequest = {
      id: newRequestId,
      productName: selectedProduct.name, // Now safe because of the check above
      date: requestDate,
      status: "Pending Inspection",
      description: formData.problemDescription
    };

    setServiceRequests([newRequest, ...serviceRequests]);
    closeClaimModal();
    alert(`Warranty Claim Submitted! Your Service Request ID is ${newRequestId}`);
  };

  return (
    <div className="min-h-screen bg-[#f6f7fb] pb-12 font-sans">
      {/* Header */}
      <div className="bg-[#2f3fbf] text-white py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">Fitness Equipment Warranty</h1>
          <p className="text-white/90 mt-2 text-sm sm:text-base">Manage warranties and request service for your purchased equipment.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        {/* Products Grid */}
        <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Your Eligible Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover border-b border-gray-100" />
              
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 text-lg leading-tight">{product.name}</h3>
                  {/* Status Dot */}
                  <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full border border-gray-200" title={product.hasActiveWarranty ? "Active Warranty" : "Warranty Expired"}>
                    <FaCircle className={`text-xs ${product.hasActiveWarranty ? "text-green-500" : "text-red-500"}`} />
                  </div>
                </div>
                
                <p className="text-sm text-gray-500 mb-1">Purchased: <span className="font-semibold text-gray-700">{product.purchaseDate}</span></p>
                <p className="text-sm text-gray-500 mb-4">
                  Warranty Status: {" "}
                  <span className={product.hasActiveWarranty ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                    {product.hasActiveWarranty ? `Active until ${product.warrantyExpiry}` : "Expired"}
                  </span>
                </p>

                {/* Action Buttons */}
                <div className="mt-auto flex flex-col gap-2">
                  {product.hasActiveWarranty ? (
                    <button 
                      onClick={() => openClaimModal(product)}
                      className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-lg font-bold hover:bg-blue-700 transition shadow-sm"
                    >
                      <FaTools /> Claim Warranty
                    </button>
                  ) : (
                    <button 
                      onClick={() => alert("Redirecting to purchase Extended Warranty...")}
                      className="w-full flex items-center justify-center gap-2 bg-yellow-50 text-yellow-700 border border-yellow-200 py-2.5 rounded-lg font-bold hover:bg-yellow-100 transition shadow-sm"
                    >
                      <FaPlusCircle /> Add Warranty Service
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Generated Service Requests Section */}
        {serviceRequests.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FaFileAlt className="text-blue-600" /> Recent Service Requests
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider border-b border-gray-200">
                    <th className="p-4 font-bold">Request ID</th>
                    <th className="p-4 font-bold">Product</th>
                    <th className="p-4 font-bold">Date</th>
                    <th className="p-4 font-bold">Status</th>
                    <th className="p-4 font-bold">Report</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {serviceRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-gray-50 transition">
                      <td className="p-4 font-bold text-blue-600">{req.id}</td>
                      <td className="p-4 text-gray-800">{req.productName}</td>
                      <td className="p-4 text-gray-600">{req.date}</td>
                      <td className="p-4">
                        <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full flex items-center w-max gap-1">
                          <FaCheckCircle /> {req.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="text-blue-600 hover:text-blue-800 font-semibold text-sm underline">
                          View Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* --- CLAIM WARRANTY MODAL --- */}
      {isModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-blue-600 px-6 py-4 flex items-center justify-between text-white">
              <h3 className="font-bold text-lg">Submit Warranty Claim</h3>
              <button onClick={closeClaimModal} className="text-white/80 hover:text-white transition">
                <FaTimes size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto">
              <div className="mb-4 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                <p className="text-sm text-blue-800 font-semibold">Product: {selectedProduct.name}</p>
                <p className="text-xs text-blue-600">ID: {selectedProduct.id}</p>
              </div>

              <form onSubmit={submitWarrantyClaim} className="space-y-4">
                {/* Problem Description */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Problem Description <span className="text-red-500">*</span></label>
                  <textarea 
                    name="problemDescription"
                    value={formData.problemDescription}
                    onChange={handleInputChange}
                    required
                    rows="3"
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    placeholder="Please describe the issue in detail..."
                  ></textarea>
                </div>

                {/* Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Contact Number <span className="text-red-500">*</span></label>
                    <input 
                      type="tel"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="e.g. +91 9876543210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Pickup/Visit Address <span className="text-red-500">*</span></label>
                    <input 
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder="Street, City, Zip"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Upload Images (Damage/Issue) <span className="text-red-500">*</span></label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition cursor-pointer relative">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleFileUpload}
                      required
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <FaUpload className="text-gray-400 text-2xl mb-2" />
                    {formData.imageFileName ? (
                      <p className="text-sm font-bold text-green-600 text-center">{formData.imageFileName} selected</p>
                    ) : (
                      <p className="text-sm font-medium text-gray-500 text-center">Click or drag image to upload</p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4 mt-6 border-t border-gray-100 flex justify-end gap-3">
                  <button type="button" onClick={closeClaimModal} className="px-5 py-2.5 rounded-lg font-bold text-gray-600 hover:bg-gray-100 transition">Cancel</button>
                  <button type="submit" className="px-5 py-2.5 rounded-lg font-bold bg-blue-600 text-white hover:bg-blue-700 transition shadow-md">Submit Claim</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FitnessEquipmentWarranty;