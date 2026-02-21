import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { useNavigate } from 'react-router-dom';
import { 
  FaTrash, FaPlus, FaMinus, FaShoppingBag, FaTruck, 
  FaCreditCard, FaRegHeart, FaHeart, FaArrowLeft, 
  FaShieldAlt, FaShippingFast, FaTag, FaCheckCircle 
} from 'react-icons/fa';
import { BsCartX } from 'react-icons/bs';

const Cart = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity,
    clearCart,
    getCartTotal,
    getShippingTotal,
    getTaxTotal,
    getGrandTotal
  } = useCart();
  
  const navigate = useNavigate();
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [freeShippingProgress, setFreeShippingProgress] = useState(0);

  // Constants
  const FREE_SHIPPING_THRESHOLD = 999;

  // --- Effects ---

  // Calculate Free Shipping Progress
  useEffect(() => {
    const total = getCartTotal();
    const progress = Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100);
    setFreeShippingProgress(progress);
  }, [cart, getCartTotal]);

  // Get Suggested Products Logic
  useEffect(() => {
    const cartCategories = [...new Set(cart.map(item => item.category))];
    let suggestions = [];

    if (cartCategories.length > 0) {
      suggestions = PRODUCTS
        .filter(p => cartCategories.includes(p.category) && !cart.some(c => c.id === p.id))
        .slice(0, 4);
    } else {
      suggestions = PRODUCTS
        .filter(p => p.category === 'Cricket' || p.isBestSeller)
        .slice(0, 4);
    }
    setSuggestedProducts(suggestions);
  }, [cart]);

  // --- Handlers ---

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(id, newQuantity);
  };

  const handleRemoveItem = (id) => {
    // You can add a toast notification here
    removeFromCart(id);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) 
        ? prev.filter((id) => id !== productId) 
        : [...prev, productId]
    );
  };

  const calculateSavings = (price, originalPrice) => {
    if (!originalPrice || originalPrice <= price) return 0;
    return originalPrice - price;
  };

  const totalSavings = cart.reduce((acc, item) => {
    return acc + (calculateSavings(item.price, item.originalPrice) * item.quantity);
  }, 0);

  // --- Render Helpers ---

  if (cart.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full border border-gray-100">
          <div className="bg-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
             <BsCartX size={48} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <button 
            onClick={() => navigate('/shop')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
          >
            Start Shopping
          </button>
        </div>
        
        {/* Suggested Section for Empty Cart */}
        <div className="mt-12 w-full max-w-6xl">
           <h3 className="text-xl font-bold text-gray-800 mb-6 px-4">Trending Now</h3>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
              {suggestedProducts.map(product => (
                 <div key={product.id} onClick={() => navigate(`/product/${product.id}`)} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md cursor-pointer transition-all">
                    <img src={product.img} alt={product.title} className="w-full h-32 object-contain mb-3"/>
                    <h4 className="font-semibold text-sm line-clamp-1">{product.title}</h4>
                    <p className="text-blue-600 font-bold mt-1">₹{product.price.toLocaleString()}</p>
                 </div>
              ))}
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 font-sans">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            Shopping Cart <span className="text-base font-normal text-gray-500">({cart.length} Items)</span>
          </h1>
          <button onClick={() => navigate('/shop')} className="hidden md:flex items-center text-blue-600 font-medium hover:underline gap-1">
             <FaArrowLeft size={12} /> Continue Shopping
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* --- LEFT COLUMN: Cart Items --- */}
          <div className="flex-1 space-y-4">
            
            {/* Free Shipping Progress Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
               <div className="flex justify-between items-center mb-2 text-sm">
                  {freeShippingProgress < 100 ? (
                    <span className="text-gray-700">Add <span className="font-bold text-blue-600">₹{(FREE_SHIPPING_THRESHOLD - getCartTotal()).toLocaleString()}</span> more for <span className="font-bold text-green-600 uppercase">Free Shipping</span></span>
                  ) : (
                    <span className="text-green-600 font-bold flex items-center gap-1"><FaCheckCircle /> You've unlocked FREE Shipping!</span>
                  )}
                  <span className="text-gray-400 text-xs">{Math.round(freeShippingProgress)}%</span>
               </div>
               <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className={`h-2.5 rounded-full transition-all duration-500 ${freeShippingProgress === 100 ? 'bg-green-500' : 'bg-blue-600'}`} 
                    style={{ width: `${freeShippingProgress}%` }}
                  ></div>
               </div>
            </div>

            {/* Cart Items List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               {cart.map((item) => (
                 <div key={`${item.id}-${item.selectedSize}`} className="p-4 sm:p-6 border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                    <div className="flex gap-4 sm:gap-6">
                       
                       {/* Image */}
                       <div 
                         className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-gray-50 rounded-lg p-2 cursor-pointer border border-gray-200"
                         onClick={() => navigate(`/product/${item.id}`)}
                       >
                          <img src={item.img} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                       </div>

                       {/* Content */}
                       <div className="flex-1 flex flex-col justify-between">
                          <div>
                             <div className="flex justify-between items-start">
                                <div>
                                   <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">{item.brand}</p>
                                   <h3 
                                     className="font-semibold text-gray-900 line-clamp-2 hover:text-blue-600 cursor-pointer mb-1"
                                     onClick={() => navigate(`/product/${item.id}`)}
                                   >
                                     {item.title}
                                   </h3>
                                   {/* Variants */}
                                   <div className="flex gap-3 text-xs text-gray-500 mb-2">
                                      {item.selectedSize && <span className="bg-gray-100 px-2 py-0.5 rounded">Size: {item.selectedSize}</span>}
                                      {item.selectedColor && <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded">Color: <span className="w-2 h-2 rounded-full" style={{backgroundColor: item.selectedColor}}></span></span>}
                                   </div>
                                </div>
                                <div className="text-right">
                                   <p className="font-bold text-lg text-gray-900">₹{item.price.toLocaleString()}</p>
                                   {item.originalPrice > item.price && (
                                      <p className="text-xs text-gray-400 line-through">₹{item.originalPrice.toLocaleString()}</p>
                                   )}
                                </div>
                             </div>
                             
                             {item.stock < 5 && (
                                <p className="text-xs text-red-500 font-medium mt-1">Only {item.stock} left in stock!</p>
                             )}
                          </div>

                          {/* Actions Row */}
                          <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
                             {/* Quantity */}
                             <div className="flex items-center border border-gray-300 rounded-lg bg-white h-9">
                                <button 
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                  className={`w-8 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-l-lg transition-colors ${item.quantity <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                  disabled={item.quantity <= 1}
                                >
                                  <FaMinus size={10} />
                                </button>
                                <span className="w-8 text-center text-sm font-semibold text-gray-900">{item.quantity}</span>
                                <button 
                                  onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                  className="w-8 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-r-lg transition-colors"
                                >
                                  <FaPlus size={10} />
                                </button>
                             </div>

                             {/* Action Buttons */}
                             <div className="flex items-center gap-4 text-sm font-medium">
                                <button 
                                  onClick={() => handleRemoveItem(item.id)}
                                  className="text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                                >
                                  <FaTrash size={14} /> <span className="hidden sm:inline">Remove</span>
                                </button>
                                <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
                                <button 
                                  onClick={() => toggleWishlist(item.id)}
                                  className={`${wishlist.includes(item.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'} flex items-center gap-1 transition-colors`}
                                >
                                  {wishlist.includes(item.id) ? <FaHeart size={14} /> : <FaRegHeart size={14} />} 
                                  <span className="hidden sm:inline">Save for Later</span>
                                </button>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
               ))}
            </div>

             {/* Clear Cart Button */}
             {cart.length > 0 && (
                <div className="flex justify-end">
                   <button 
                     onClick={() => { if(window.confirm('Clear all items?')) clearCart() }}
                     className="text-gray-400 hover:text-red-600 text-sm font-medium flex items-center gap-2 px-4 py-2"
                   >
                      Clear Cart
                   </button>
                </div>
             )}
          </div>

          {/* --- RIGHT COLUMN: Order Summary --- */}
          <div className="lg:w-96 flex-shrink-0">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:sticky lg:top-4">
                <h2 className="text-lg font-bold text-gray-800 mb-6 pb-2 border-b border-gray-100">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                   <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-medium">₹{getCartTotal().toLocaleString()}</span>
                   </div>
                   
                   <div className="flex justify-between text-gray-600">
                      <span>Tax (18% GST)</span>
                      <span className="font-medium">₹{getTaxTotal().toLocaleString()}</span>
                   </div>

                   <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      {getShippingTotal() === 0 ? (
                         <span className="text-green-600 font-bold text-sm">FREE</span>
                      ) : (
                         <span className="font-medium">₹{getShippingTotal()}</span>
                      )}
                   </div>

                   {totalSavings > 0 && (
                     <div className="flex justify-between text-green-600 text-sm bg-green-50 p-2 rounded border border-green-100">
                        <span className="flex items-center gap-1"><FaTag size={12}/> Total Savings</span>
                        <span className="font-bold">- ₹{totalSavings.toLocaleString()}</span>
                     </div>
                   )}

                   <div className="border-t border-dashed border-gray-300 my-4"></div>

                   <div className="flex justify-between items-end">
                      <span className="font-bold text-gray-800 text-lg">Total Amount</span>
                      <span className="font-black text-2xl text-blue-600">₹{getGrandTotal().toLocaleString()}</span>
                   </div>
                </div>

                <button 
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 mb-4"
                >
                   <FaCreditCard /> PROCEED TO CHECKOUT
                </button>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-2">
                   <div className="flex flex-col items-center justify-center p-2 bg-gray-50 rounded text-gray-500 text-xs text-center">
                      <FaShieldAlt className="mb-1 text-gray-400" /> Secure Payment
                   </div>
                   <div className="flex flex-col items-center justify-center p-2 bg-gray-50 rounded text-gray-500 text-xs text-center">
                      <FaShippingFast className="mb-1 text-gray-400" /> Fast Delivery
                   </div>
                </div>
             </div>
          </div>

        </div>

        {/* --- Suggested Products --- */}
        {suggestedProducts.length > 0 && (
          <div className="mt-16">
             <h2 className="text-xl font-bold text-gray-800 mb-6">You might also like</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {suggestedProducts.map(product => (
                   <div 
                     key={product.id} 
                     onClick={() => navigate(`/product/${product.id}`)}
                     className="bg-white border border-gray-100 rounded-lg p-4 cursor-pointer hover:shadow-lg transition-all duration-300 group"
                   >
                      <div className="h-40 bg-gray-50 rounded-lg mb-4 p-4 flex items-center justify-center relative overflow-hidden">
                         <img src={product.img} alt={product.title} className="h-full w-auto object-contain group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <p className="text-xs text-gray-500 font-bold uppercase">{product.brand}</p>
                      <h4 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-1">{product.title}</h4>
                      <div className="flex items-center justify-between">
                         <span className="font-bold text-blue-600">₹{product.price.toLocaleString()}</span>
                         <button className="text-blue-600 hover:bg-blue-50 p-2 rounded-full transition-colors font-bold text-xs uppercase">
                            View
                         </button>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;