import React, { useState } from 'react';
import { 
  FaStar, FaShoppingCart, FaHeart, FaEye, 
  FaBalanceScale, FaShareAlt, FaTruck, 
  FaClock, FaCheck, FaRegHeart, FaFire
} from 'react-icons/fa';

// Added onAddToCart to props
const ProductCard = ({ product, compact = false, onAddToCart }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '#000000');
  
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const isNew = product.isNew || (Date.now() - new Date(product.createdAt).getTime()) < 7 * 24 * 60 * 60 * 1000;
  const isBestSeller = product.isBestSeller || product.rating > 4.5;
  const freeDelivery = product.price > 999;

  // Wrapper to handle cart click without triggering navigation
  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevents clicking the card and going to product page
    e.preventDefault();
    
    if (onAddToCart) {
      // We pass the product and the selected options (if needed by your logic)
      onAddToCart(product, { size: selectedSize, color: selectedColor });
    }
    
    // Optional: Close quick view if it's open
    if (showQuickView) setShowQuickView(false);
  };

  // ========== COMPACT VIEW (for Recently Viewed) ==========
  if (compact) {
    return (
      <div className="bg-white group border border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden flex flex-col h-full relative">
        {/* Quick Actions */}
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button 
            onClick={(e) => { e.stopPropagation(); setIsWishlisted(!isWishlisted); }}
            className={`p-1.5 rounded-full shadow-md ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white text-gray-500 hover:text-red-500'}`}
          >
            {isWishlisted ? <FaHeart size={10} /> : <FaRegHeart size={10} />}
          </button>
        </div>

        {/* Image */}
        <div className="relative h-32 w-full overflow-hidden bg-gray-50 p-2 flex items-center justify-center">
          <img 
            src={product.img} 
            alt={product.title} 
            className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-500" 
          />
        </div>

        {/* Content */}
        <div className="p-3 flex flex-col flex-grow">
          <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2" title={product.title}>
            {product.title}
          </h3>
          
          <div className="flex items-baseline gap-1 mt-auto">
            <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          
          {freeDelivery && (
            <div className="mt-1 flex items-center gap-1 text-xs text-green-600">
              <FaTruck size={8} /> Free Delivery
            </div>
          )}
        </div>
      </div>
    );
  }

  // ========== FULL VIEW ==========
  return (
    <div className="bg-white group border border-gray-100 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 rounded-xl overflow-hidden flex flex-col h-full relative">
      
      {/* ========== BADGES & QUICK ACTIONS ========== */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {discount > 0 && (
          <span className="bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-black px-2 py-1 rounded-sm shadow-lg">
            -{discount}% OFF
          </span>
        )}
        {isNew && (
          <span className="bg-gradient-to-r from-green-500 to-teal-600 text-white text-xs font-black px-2 py-1 rounded-sm shadow-lg">
            NEW
          </span>
        )}
        {isBestSeller && (
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-black px-2 py-1 rounded-sm shadow-lg flex items-center gap-1">
            <FaFire size={8} /> BESTSELLER
          </span>
        )}
      </div>

      {/* ========== QUICK ACTION BUTTONS ========== */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <button 
          onClick={(e) => { e.stopPropagation(); setIsWishlisted(!isWishlisted); }}
          className={`p-2.5 rounded-full shadow-lg ${isWishlisted ? 'bg-red-500 text-white animate-pulse' : 'bg-white text-gray-500 hover:text-red-500'}`}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishlisted ? <FaHeart size={14} /> : <FaRegHeart size={14} />}
        </button>
        
        <button 
          onMouseEnter={() => setShowQuickView(true)}
          onMouseLeave={() => setShowQuickView(false)}
          className="p-2.5 rounded-full shadow-lg bg-white text-gray-500 hover:text-blue-600"
          title="Quick View"
        >
          <FaEye size={14} />
        </button>
      </div>

      {/* ========== QUICK VIEW POPUP ========== */}
      {showQuickView && (
        <div className="absolute inset-0 z-20 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 animate-fadeIn">
          <h3 className="font-bold text-gray-900 text-center mb-3">{product.title}</h3>
          
          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 mb-1">Color:</p>
              <div className="flex gap-2">
                {product.colors.slice(0, 4).map((color, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => { e.stopPropagation(); setSelectedColor(color); }}
                    className={`w-6 h-6 rounded-full border-2 ${selectedColor === color ? 'border-blue-600' : 'border-gray-300'}`}
                    style={{ backgroundColor: color }}
                    title={`Color option ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          )}
          
          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-gray-600 mb-1">Size:</p>
              <div className="flex gap-1">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={(e) => { e.stopPropagation(); setSelectedSize(size); }}
                    className={`px-2 py-1 text-xs rounded ${selectedSize === size ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {/* Quick View Add to Cart Button */}
          <button 
            onClick={handleAddToCart}
            className="mt-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2 px-4 rounded-lg w-full transition-colors"
          >
            Add to Cart - ₹{product.price.toLocaleString()}
          </button>
        </div>
      )}

      {/* ========== PRODUCT IMAGE ========== */}
      <div className="relative h-56 w-full overflow-hidden bg-gradient-to-b from-gray-50 to-white p-6 flex items-center justify-center">
        <img 
          src={product.img} 
          alt={product.title} 
          className="h-full w-auto object-contain group-hover:scale-110 transition-transform duration-700" 
        />
        
        {/* Stock Status */}
        {product.stock && product.stock < 10 && (
          <div className="absolute bottom-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            Only {product.stock} left!
          </div>
        )}
      </div>

      {/* ========== PRODUCT CONTENT ========== */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* Brand & Category */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 font-bold uppercase">{product.brand}</span>
          <span className="text-xs text-gray-400">{product.category}</span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 min-h-[40px] hover:text-blue-600 transition-colors cursor-pointer" title={product.title}>
          {product.title}
        </h3>

        {/* Rating & Reviews */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-blue-50 px-2 py-1 rounded-md">
              <FaStar className="text-yellow-500 text-sm" />
              <span className="text-xs font-bold text-gray-800 ml-1">{product.rating}</span>
            </div>
            <span className="text-xs text-gray-400">({product.reviewCount || Math.floor(Math.random() * 500)} reviews)</span>
          </div>
          
          {product.deliveryTime && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <FaClock size={10} /> {product.deliveryTime}
            </div>
          )}
        </div>

        {/* Color Dots (if available) */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1 mb-3">
            {product.colors.slice(0, 3).map((color, idx) => (
              <div
                key={idx}
                className="w-3 h-3 rounded-full border border-gray-300"
                style={{ backgroundColor: color }}
                title={`Available in ${color}`}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-xs text-gray-400">+{product.colors.length - 3} more</span>
            )}
          </div>
        )}

        {/* Price & Discount */}
        <div className="mt-auto mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">₹{product.price.toLocaleString()}</span>
            
            {product.originalPrice > product.price && (
              <div className="flex flex-col">
                <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                <span className="text-xs text-green-600 font-bold">Save ₹{(product.originalPrice - product.price).toLocaleString()}</span>
              </div>
            )}
          </div>
          
          {/* EMI Option */}
          {product.price > 1999 && (
            <div className="mt-1 text-xs text-gray-600">
              EMI from ₹{Math.round(product.price / 6).toLocaleString()}/month
            </div>
          )}
        </div>

        {/* Delivery Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          {freeDelivery ? (
            <div className="flex items-center gap-1 text-green-600 font-bold">
              <FaTruck size={12} /> <span>FREE Delivery</span>
            </div>
          ) : (
            <div>Delivery: ₹79</div>
          )}
          
          <div className="flex items-center gap-1">
            <FaCheck size={10} className="text-green-500" />
            <span>In Stock</span>
          </div>
        </div>
      </div>

      {/* ========== ACTION BUTTONS ========== */}
      <div className="p-4 pt-0 flex gap-2">
        <button 
          onClick={handleAddToCart}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold text-sm py-3 uppercase tracking-wide transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg transform hover:-translate-y-0.5"
        >
          <FaShoppingCart /> Add to Cart
        </button>
      </div>
    </div>
  );
};

// Add CSS for fade-in animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fadeIn {
    animation: fadeIn 0.2s ease-out;
  }
`;
document.head.appendChild(style);

export default ProductCard;