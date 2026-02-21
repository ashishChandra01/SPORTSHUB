import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

import {
  FaStar,
  FaShoppingCart,
  FaHeart,
  FaBolt,
  FaShippingFast,
  FaShieldAlt,
  FaTag,
  FaTruck,
  FaCheckCircle,
  FaPlus,
  FaMinus,
} from "react-icons/fa";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, wishlist } = useWishlist(); // Use wishlist state directly

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  const [relatedProducts, setRelatedProducts] = useState([]);

  // Check if item is in wishlist
  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  useEffect(() => {
    // Ensure ID comparison is type-safe
    const foundProduct = PRODUCTS.find((p) => p.id === parseInt(id));

    if (foundProduct) {
      setProduct(foundProduct);
      // Default to first option or empty string
      setSelectedColor(foundProduct.colors?.[0] || "");
      setSelectedSize(foundProduct.sizes?.[0] || "");
      setSelectedImage(0);
      setQuantity(1);

      // Filter related products
      const related = PRODUCTS.filter(
        (p) => p.category === foundProduct.category && p.id !== foundProduct.id,
      ).slice(0, 4);

      setRelatedProducts(related);
    } else {
        // Handle product not found (optional redirect)
        // navigate('/shop'); 
    }
  }, [id, navigate]);

  const showNotificationMessage = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(product, quantity, selectedColor, selectedSize); // Pass arguments correctly

    showNotificationMessage(`✓ ${product.title} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => {
      navigate("/cart"); // Redirect to cart instead of checkout for better UX flow
    }, 500);
  };

  const handleWishlistToggle = () => {
    if (!product) return;

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      showNotificationMessage(`Removed from wishlist`);
    } else {
      addToWishlist(product);
      showNotificationMessage(`❤ Added to wishlist`);
    }
  };

  const handleQuantityChange = (type) => {
    if (type === "increase") setQuantity((prev) => prev + 1);
    if (type === "decrease" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleRelatedProductClick = (productId) => {
    navigate(`/product/${productId}`);
    window.scrollTo(0, 0);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === Math.ceil(rating) && rating % 1 > 0) {
        stars.push(<FaStar key={i} className="text-yellow-400 opacity-60" />);
      } else {
        stars.push(<FaStar key={i} className="text-slate-300" />);
      }
    }
    return stars;
  };

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-indigo-600 animate-spin" />
        <p className="text-slate-600 font-semibold">
          Loading product details...
        </p>
      </div>
    );
  }

  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  // Handle single image vs multiple images array
  const images = product.images && product.images.length > 0 ? product.images : [product.img];
  const colors = product.colors || []; // Handle cases with no colors
  const sizes = product.sizes || []; // Handle cases with no sizes

  return (
    <>
      <div className="bg-slate-50 min-h-screen py-6 sm:py-10">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <div className="text-sm text-slate-600 mb-4 sm:mb-6 flex flex-wrap items-center gap-2">
            <Link to="/" className="text-indigo-600 font-semibold hover:underline">Home</Link>
            <span className="text-slate-400">/</span>
            <Link to="/shop" className="text-indigo-600 font-semibold hover:underline">Shop</Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-700 font-semibold line-clamp-1">{product.title}</span>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 p-4 sm:p-6 lg:p-8">
              
              {/* LEFT: Images */}
              <div className="lg:sticky lg:top-24 self-start">
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex items-center justify-center h-[300px] sm:h-[400px] lg:h-[500px]">
                  <img
                    src={images[selectedImage]}
                    alt={product.title}
                    className="w-full h-full object-contain p-4 transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                    <div className="mt-4 flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                    {images.map((img, index) => (
                        <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 overflow-hidden bg-white transition ${
                            selectedImage === index
                            ? "border-indigo-600 shadow-md scale-105"
                            : "border-slate-200 hover:border-indigo-300"
                        }`}
                        >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                        </button>
                    ))}
                    </div>
                )}
              </div>

              {/* RIGHT: Product Info */}
              <div>
                <div className="text-indigo-600 font-bold text-sm sm:text-base uppercase tracking-wide">
                  {product.brand}
                </div>

                <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                  {product.title}
                </h1>

                <div className="mt-3 inline-flex items-center rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs sm:text-sm font-bold">
                  {product.category}
                </div>

                {/* Rating */}
                <div className="mt-5 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-5">
                  <div className="inline-flex items-center gap-2 bg-green-600 text-white px-3 py-1.5 rounded-lg font-bold text-sm shadow-sm">
                    {product.rating} <FaStar className="text-white" />
                  </div>
                  <span className="text-slate-400">|</span>
                  <div className="text-sm text-slate-600">
                    <strong className="text-slate-900">1,234</strong> Ratings & <strong className="text-slate-900">567</strong> Reviews
                  </div>
                </div>

                {/* Price */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-end gap-3">
                    <div className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                      ₹{product.price.toLocaleString()}
                    </div>
                    {product.originalPrice && (
                      <>
                        <div className="text-lg sm:text-xl text-slate-400 line-through font-semibold mb-1">
                          ₹{product.originalPrice.toLocaleString()}
                        </div>
                        <div className="text-green-600 font-bold text-sm sm:text-base mb-1">
                          {discountPercentage}% off
                        </div>
                      </>
                    )}
                  </div>
                  {product.originalPrice && (
                    <div className="mt-1 text-green-600 font-semibold text-sm">
                      You save ₹{(product.originalPrice - product.price).toLocaleString()}
                    </div>
                  )}
                  <div className="mt-2 text-xs sm:text-sm text-slate-500">Inclusive of all taxes</div>
                </div>

                {/* Color Selection */}
                {colors.length > 0 && (
                  <div className="mt-6">
                    <label className="block text-sm font-bold text-slate-800 mb-2">Color: {selectedColor}</label>
                    <div className="flex flex-wrap gap-3">
                      {colors.map((color, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedColor(color)}
                          className={`w-10 h-10 rounded-full border-2 transition relative shadow-sm ${selectedColor === color ? "border-indigo-600 ring-2 ring-indigo-100" : "border-slate-200 hover:border-slate-400"}`}
                          style={{ backgroundColor: color }}
                          title={color}
                        >
                          {selectedColor === color && <span className="absolute inset-0 flex items-center justify-center text-white text-xs drop-shadow-md">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selection */}
                {sizes.length > 0 && (
                  <div className="mt-6">
                    <label className="block text-sm font-bold text-slate-800 mb-2">Size: {selectedSize}</label>
                    <div className="flex flex-wrap gap-2">
                      {sizes.map((size, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 rounded-xl font-bold border transition text-sm ${selectedSize === size ? "bg-indigo-600 text-white border-indigo-600 shadow-md" : "bg-white text-slate-700 border-slate-200 hover:border-indigo-400 hover:text-indigo-600"}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity + Actions */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 border-t border-slate-200 pt-6">
                   {/* Quantity */}
                   <div className="flex items-center gap-3">
                      <div className="flex items-center border border-slate-300 rounded-xl bg-white">
                         <button onClick={() => handleQuantityChange("decrease")} disabled={quantity <= 1} className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded-l-xl disabled:opacity-50"><FaMinus size={10}/></button>
                         <span className="w-10 text-center font-bold text-slate-900">{quantity}</span>
                         <button onClick={() => handleQuantityChange("increase")} className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded-r-xl"><FaPlus size={10}/></button>
                      </div>
                   </div>

                   {/* Buttons */}
                   <div className="flex-1 grid grid-cols-2 gap-3">
                      <button onClick={handleAddToCart} disabled={product.stock === 0} className="w-full rounded-xl py-3 font-bold text-white bg-indigo-600 hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                         <FaShoppingCart /> Add to Cart
                      </button>
                      <button onClick={handleBuyNow} disabled={product.stock === 0} className="w-full rounded-xl py-3 font-bold text-white bg-orange-500 hover:bg-orange-600 transition shadow-lg shadow-orange-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                         <FaBolt /> Buy Now
                      </button>
                   </div>
                   
                   {/* Wishlist Button */}
                   <button onClick={handleWishlistToggle} className="w-12 sm:w-auto rounded-xl border border-slate-300 bg-white hover:bg-red-50 hover:border-red-200 transition flex items-center justify-center sm:px-4 text-slate-400 hover:text-red-500">
                      <FaHeart className={`text-xl ${isInWishlist(product.id) ? "text-red-500" : ""}`} />
                   </button>
                </div>

                {/* Delivery Info */}
                <div className="mt-6 bg-slate-50 rounded-xl p-4 border border-slate-200">
                   <div className="flex items-center gap-2 font-bold text-slate-800 mb-2"><FaTruck className="text-indigo-600"/> Delivery Options</div>
                   <p className="text-sm text-slate-600 mb-1">Enter your Pincode to check availability</p>
                   <div className="flex items-center gap-2 text-sm text-green-700 font-semibold"><FaCheckCircle/> Free Delivery available</div>
                   <div className="flex items-center gap-2 text-sm text-slate-600 mt-1"><FaShieldAlt className="text-indigo-600"/> 1 Year Warranty & 7 Days Replacement</div>
                </div>

              </div>
            </div>

            {/* Tabs Section */}
            <div className="border-t border-slate-200 mt-8">
              <div className="flex overflow-x-auto border-b border-slate-200">
                {["description", "specifications", "reviews"].map(tab => (
                   <button 
                     key={tab} 
                     onClick={() => setActiveTab(tab)}
                     className={`px-6 py-4 font-bold text-sm capitalize whitespace-nowrap border-b-2 transition-colors ${activeTab === tab ? "border-indigo-600 text-indigo-600 bg-indigo-50/50" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`}
                   >
                     {tab}
                   </button>
                ))}
              </div>
              
              <div className="p-6 sm:p-8 bg-slate-50/50 min-h-[200px]">
                 {activeTab === "description" && (
                    <div className="prose max-w-none text-slate-700">
                       <p>{product.description || "Experience top-tier performance with our premium sports gear. Designed for athletes who demand the best, this product offers superior durability, comfort, and style."}</p>
                       <ul className="mt-4 list-disc pl-5 space-y-2">
                          <li>High-quality durable material</li>
                          <li>Ergonomic design for maximum comfort</li>
                          <li>Suitable for professional and recreational use</li>
                          <li>Easy to maintain and clean</li>
                       </ul>
                    </div>
                 )}
                 {activeTab === "specifications" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="flex justify-between border-b border-slate-200 py-2"><span className="text-slate-500">Brand</span><span className="font-semibold text-slate-800">{product.brand}</span></div>
                       <div className="flex justify-between border-b border-slate-200 py-2"><span className="text-slate-500">Category</span><span className="font-semibold text-slate-800">{product.category}</span></div>
                       <div className="flex justify-between border-b border-slate-200 py-2"><span className="text-slate-500">Material</span><span className="font-semibold text-slate-800">Premium Composite</span></div>
                       <div className="flex justify-between border-b border-slate-200 py-2"><span className="text-slate-500">Weight</span><span className="font-semibold text-slate-800">450g</span></div>
                       <div className="flex justify-between border-b border-slate-200 py-2"><span className="text-slate-500">Origin</span><span className="font-semibold text-slate-800">India</span></div>
                    </div>
                 )}
                 {activeTab === "reviews" && (
                    <div className="space-y-4">
                       {[1, 2].map((review, i) => (
                          <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                             <div className="flex items-center gap-2 mb-2">
                                <div className="bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">5 <FaStar size={10}/></div>
                                <span className="font-bold text-slate-800">Excellent Product!</span>
                             </div>
                             <p className="text-sm text-slate-600">Really loved the quality. It matches the description perfectly. Delivery was super fast too!</p>
                             <div className="mt-3 text-xs text-slate-400 flex items-center gap-2">
                                <span>Rahul Kumar</span> • <span>Certified Buyer</span> • <span>2 days ago</span>
                             </div>
                          </div>
                       ))}
                    </div>
                 )}
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Similar Products</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {relatedProducts.map((relatedProduct) => (
                  <div
                    key={relatedProduct.id}
                    onClick={() => handleRelatedProductClick(relatedProduct.id)}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg transition cursor-pointer overflow-hidden group"
                  >
                    <div className="h-40 sm:h-52 p-4 flex items-center justify-center bg-gray-50 group-hover:bg-white transition">
                      <img src={relatedProduct.img} alt={relatedProduct.title} className="w-full h-full object-contain mix-blend-multiply" />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-slate-800 text-sm line-clamp-2 mb-2 group-hover:text-indigo-600 transition">{relatedProduct.title}</h4>
                      <div className="flex items-center justify-between">
                         <span className="font-extrabold text-slate-900">₹{relatedProduct.price.toLocaleString()}</span>
                         <div className="flex items-center text-xs font-bold bg-green-50 text-green-700 px-2 py-0.5 rounded">{relatedProduct.rating} <FaStar size={10} className="ml-1"/></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slideInRight">
          <FaCheckCircle className="text-green-400 text-xl" />
          <span className="font-semibold">{notificationMessage}</span>
        </div>
      )}
    </>
  );
};

export default ProductDetails;