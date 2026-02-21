import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products'; // Import your product data
import {
  FaHeart,
  FaShoppingCart,
  FaTrash,
  FaStar,
  FaArrowLeft,
  FaRegSadTear,
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowRight,
  FaFire
} from 'react-icons/fa';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist, addToWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  // Simple Notification State
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle moving item to cart
  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    showNotification(`${product.title} moved to Cart!`, 'success');
  };

  // Handle Add to Cart from Recommendations
  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product, 1);
    showNotification(`${product.title} added to Cart!`, 'success');
  };

  const handleRemove = (productId) => {
      removeFromWishlist(productId);
      showNotification('Item removed from Wishlist', 'error');
  };

  // --- Logic: You Might Also Like ---
  // Filter products that are NOT in the wishlist to show as recommendations
  const recommendations = useMemo(() => {
    return PRODUCTS.filter(p => !wishlist.some(w => w.id === p.id))
                   .sort(() => 0.5 - Math.random()) // Shuffle
                   .slice(0, 4); // Take 4
  }, [wishlist]);

  // --- Render Recommendation Card Helper ---
  const renderRecommendationCard = (product) => (
    <div 
      key={product.id} 
      onClick={() => navigate(`/product/${product.id}`)}
      className="group bg-white border border-gray-100 rounded-2xl p-4 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      <div className="relative h-48 mb-4 bg-gray-50 rounded-xl overflow-hidden">
        <img 
          src={product.img} 
          alt={product.title} 
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500 p-2" 
        />
        <button 
          onClick={(e) => {
            e.stopPropagation();
            addToWishlist(product);
            showNotification('Added to Wishlist');
          }}
          className="absolute top-2 right-2 p-2 bg-white/80 rounded-full text-gray-400 hover:text-red-500 shadow-sm"
        >
          <FaHeart />
        </button>
      </div>
      
      <div className="flex-1 flex flex-col">
        <h4 className="font-bold text-gray-900 text-sm mb-1 line-clamp-1">{product.title}</h4>
        <p className="text-xs text-gray-500 mb-2">{product.category}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="font-black text-slate-900">₹{product.price.toLocaleString()}</span>
          <button 
            onClick={(e) => handleAddToCart(e, product)}
            className="bg-blue-100 text-blue-600 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition-colors"
          >
            <FaShoppingCart size={14} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12 font-sans relative">
      
      {/* Toast Notification */}
      {notification && (
        <div className={`fixed top-24 right-4 z-[9999] px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 transition-all duration-300 transform translate-y-0 opacity-100 ${notification.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
             {notification.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
             <span className="font-bold">{notification.message}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* --- Header --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 flex items-center gap-3">
              <span className="text-red-500"><FaHeart /></span> My Wishlist
            </h1>
            <p className="text-gray-500 mt-2 font-medium">
              {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
            </p>
          </div>

          {wishlist.length > 0 && (
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to clear your wishlist?')) {
                  clearWishlist();
                  showNotification('Wishlist cleared', 'error');
                }
              }}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 rounded-xl font-bold transition-all shadow-sm hover:shadow-md"
            >
              <FaTrash size={14} /> Clear All
            </button>
          )}
        </div>

        {/* --- Main Content --- */}
        {wishlist.length === 0 ? (
          // Empty State
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm text-center w-full border border-gray-100 mb-12">
            <div className="bg-red-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500 animate-pulse-slow">
              <FaHeart size={40} />
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-8 leading-relaxed max-w-md mx-auto">
              It looks like you haven't found anything yet. Explore our products and save your favorites here!
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <FaArrowLeft size={14} /> Start Shopping
            </Link>
          </div>
        ) : (
          // Wishlist Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {wishlist.map((product) => {
              const discount = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0;

              return (
                <div
                  key={product.id}
                  className="group relative bg-white border border-gray-200 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col hover:border-blue-200"
                >
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemove(product.id);
                    }}
                    className="absolute top-3 right-3 z-10 p-2.5 bg-white/90 backdrop-blur-md text-gray-400 hover:text-red-500 rounded-full shadow-sm hover:bg-red-50 transition-colors border border-gray-100 hover:border-red-100"
                    title="Remove from Wishlist"
                  >
                    <FaTrash size={14} />
                  </button>

                  <div 
                      className="relative h-64 bg-gray-50 p-6 flex items-center justify-center overflow-hidden cursor-pointer"
                      onClick={() => navigate(`/product/${product.id}`)}
                  >
                    <img
                      src={product.img}
                      alt={product.title}
                      className="h-full w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                    />
                    {discount > 0 && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-lg">
                        -{discount}% OFF
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">{product.brand}</p>
                      <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg text-yellow-700 text-xs font-bold border border-yellow-100">
                        {product.rating} <FaStar size={10} />
                      </div>
                    </div>

                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors text-base leading-snug">
                      <Link to={`/product/${product.id}`}>{product.title}</Link>
                    </h3>

                    <div className="mt-auto mb-5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-gray-900">₹{product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-400 line-through font-medium">₹{product.originalPrice.toLocaleString()}</span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 active:translate-y-0"
                    >
                      <FaShoppingCart size={16} /> Move to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* --- You Might Also Like Section --- */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><FaFire size={20} /></div>
             <h2 className="text-2xl font-black text-gray-900">You Might Also Like</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {recommendations.map(item => renderRecommendationCard(item))}
          </div>
        </div>

        {/* --- View More Products Button --- */}
        <div className="text-center py-8 border-t border-gray-200">
          <p className="text-gray-500 mb-4 font-medium">Looking for something else?</p>
          <Link 
            to="/shop" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 hover:bg-gray-800 text-white rounded-full font-bold transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            View More Products <FaArrowRight />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Wishlist;