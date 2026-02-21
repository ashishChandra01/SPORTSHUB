// pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Brands from '../components/Brands';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useFilter } from '../context/FilterContext';
import { 
  FaArrowRight, FaShoppingCart, FaHeart, FaStar, FaFire,
  FaClock, FaEye, FaCheckCircle, FaCrown, FaShoppingBag,
  FaRegHeart, FaShareAlt, FaTruck, FaCheck, FaBolt,
  FaMapMarkerAlt, FaShippingFast, FaUndo, FaHeadset,
  FaShieldAlt, FaTag, FaGift, FaTrophy, FaUsers, FaLeaf,
  FaPlay, FaChevronLeft, FaChevronRight, FaBicycle,
  FaRunning, FaSwimmer, FaDumbbell, FaMountain, FaFutbol,
  FaBasketballBall, FaCampground, FaChartLine, FaBoxOpen,
  FaTags, FaPercent, FaMedal, FaAward, FaStore, FaUserTie,
  FaUserFriends, FaUserGraduate, FaGem, FaCalendarAlt,
  FaInfoCircle, FaExclamationTriangle, FaTrash, FaThumbsUp,
  FaMoneyBillWave, FaSearch, FaFilter, FaCaretRight,
  FaUserCircle, FaSnowflake, FaTshirt, FaBath
} from 'react-icons/fa';

const Home = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { updateFilter, clearFilters } = useFilter();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  // --- Handlers ---

  // 1. Navigation Handler
  const handleProductClick = (id) => {
    window.scrollTo(0, 0);
    navigate(`/product/${id}`);
  };

  // 2. Category Click Handler
  const handleCategoryClick = (categoryName) => {
    clearFilters();
    updateFilter("category", categoryName);
    window.scrollTo(0, 0);
    navigate("/shop");
  };

  // 3. Add to Cart Wrapper
  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    // Ensure product has necessary fields if coming from static local data
    const cartItem = {
      id: product.id || Date.now(), // Fallback ID for static items
      title: product.name || product.title,
      price: typeof product.price === 'string' ? parseInt(product.price.replace(/,/g, '')) : product.price,
      img: product.img,
      category: product.category || 'General',
      brand: 'SportsHub'
    };
    addToCart(cartItem, 1);
    // You can add a toast notification here
  };

  // 4. Wishlist Toggle Wrapper
  const handleWishlistToggle = (e, product) => {
    e.stopPropagation();
    const productId = product.id || 999; // Fallback ID
    const exists = wishlist.find(item => item.id === productId);
    
    if (exists) {
      removeFromWishlist(productId);
    } else {
      const wishlistItem = {
        id: productId,
        title: product.name || product.title,
        price: typeof product.price === 'string' ? parseInt(product.price.replace(/,/g, '')) : product.price,
        img: product.img,
        brand: 'SportsHub',
        rating: 4.5
      };
      addToWishlist(wishlistItem);
    }
  };

  const isWishlisted = (id) => wishlist.some(item => item.id === id);

  // --- Data ---

  const mainSlider = [
    { 
      id: 1, 
      title: 'Summer Sports Fest', 
      subtitle: 'Up to 60% OFF on All Sports Gear', 
      bgColor: 'bg-gradient-to-r from-blue-600 to-blue-800', 
      img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1600&q=80',
      cta: 'Shop Summer Collection',
      icon: <FaFire className="text-yellow-400" />,
      linkCategory: 'Running'
    },
    { 
      id: 2, 
      title: 'Fitness Revolution', 
      subtitle: 'New Gym Equipment from ₹499', 
      bgColor: 'bg-gradient-to-r from-green-600 to-green-800', 
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80',
      cta: 'Explore Fitness Gear',
      icon: <FaDumbbell className="text-white" />,
      linkCategory: 'Gym'
    },
    { 
      id: 3, 
      title: 'Outdoor Adventure Awaits', 
      subtitle: 'Camping & Hiking Essentials Sale', 
      bgColor: 'bg-gradient-to-r from-orange-600 to-orange-800', 
      img: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=1600&q=80',
      cta: 'Get Adventure Ready',
      icon: <FaMountain className="text-white" />,
      linkCategory: 'Outdoor'
    },
  ];

  const offerOfTheDay = {
    id: 901,
    title: 'Pro Cricket Bat + Gloves Combo',
    description: 'Professional grade English willow bat with premium batting gloves',
    price: '5,999',
    originalPrice: '11,998',
    discount: '50%',
    tag: 'Deal of the Day',
    img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
    expiry: 'Offer ends at midnight',
    icon: <FaCrown className="text-yellow-300" />
  };

  // Static Data with IDs added for functionality
  const expertPicks = [
    { id: 201, name: 'Carbon Road Bike', price: '45,999', expert: 'Michele Ferrari', expertRole: 'Pro Cyclist', note: 'Lightweight frame for competitive racing', img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500&q=80', badge: 'Editor\'s Choice', icon: <FaBicycle /> },
    { id: 202, name: 'Competition Swim Gear', price: '3,999', expert: 'Michael Phelps', expertRole: 'Olympic Champion', note: 'Reduces drag by 15% in water', img: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=500&q=80', badge: 'Pro Recommended', icon: <FaSwimmer /> },
    { id: 203, name: 'Advanced Home Gym Set', price: '32,499', expert: 'Ronnie Coleman', expertRole: 'Bodybuilding Champion', note: 'Perfect for strength training', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80', badge: 'Top Pick', icon: <FaDumbbell /> },
    { id: 204, name: 'Trail Running Shoes', price: '3,299', expert: 'Kilian Jornet', expertRole: 'Ultra Runner', note: 'Superior grip on mountain trails', img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=500&q=80', badge: 'Expert Verified', icon: <FaRunning /> },
  ];

  const recommendations = [
    { id: 301, name: 'Sports Backpack 30L', price: '1,299', category: 'Accessories', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80', match: '90%', icon: <FaBoxOpen /> },
    { id: 302, name: 'Compression Tights', price: '999', category: 'Activewear', img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1169&auto=format&fit=crop', match: '88%', icon: <FaRunning /> },
    { id: 303, name: 'Protein Shaker Bottle', price: '349', category: 'Nutrition', img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80', match: '85%', icon: <FaLeaf /> },
    { id: 304, name: 'Jump Rope Pro', price: '499', category: 'Fitness', img: 'https://images.unsplash.com/photo-1651315283994-03ec73dc21f1?q=80&w=1025&auto=format&fit=crop', match: '82%', icon: <FaHeart /> },
    { id: 305, name: 'Resistance Bands', price: '699', category: 'Training', img: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&q=80', match: '75%', icon: <FaFire /> },
  ];

  const sportsCategories = [
    { name: 'Jackets', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80', icon: <FaSnowflake /> },
    { name: 'Badminton', img: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=200&q=80', icon: <FaTrophy /> },
    { name: 'Gym', img: 'https://images.unsplash.com/photo-1652364653960-1c23c208ef43?q=80&w=880&auto=format&fit=crop', icon: <FaTshirt /> },
    { name: 'Football', img: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=200&q=80', icon: <FaFutbol /> },
    { name: 'Outdoor', img: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=200&q=80', icon: <FaCampground /> },
    { name: 'Swimming', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&q=80', icon: <FaBath /> },
    { name: 'Running', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80', icon: <FaRunning /> },
    { name: 'Tennis', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80', icon: <FaTshirt /> },
  ];

  const exploreCategories = [
    { name: 'Men', count: '200+', img: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&q=80', color: 'from-blue-500 to-blue-700', icon: <FaUserTie /> },
    { name: 'Women', count: '150+', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80', color: 'from-pink-500 to-pink-700', icon: <FaUserFriends /> },
    { name: 'Kids', count: '100+', img: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&q=80', color: 'from-green-500 to-green-700', icon: <FaUserGraduate /> },
    { name: 'Fitness', count: '300+', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80', color: 'from-red-500 to-red-700', icon: <FaDumbbell /> },
    { name: 'Outdoor', count: '180+', img: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=400&q=80', color: 'from-yellow-500 to-yellow-700', icon: <FaMountain /> },
    { name: 'Team', count: '250+', img: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&q=80', color: 'from-purple-500 to-purple-700', icon: <FaTrophy /> },
  ];

  const budgetPicks = [
    { id: 401, title: "Yoga Mats", price: "399", img: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80", rating: 4.5, icon: <FaLeaf /> },
    { id: 402, title: "Running Shoes", price: "1,299", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", rating: 4.7, icon: <FaRunning /> },
    { id: 403, title: "Sports Tees", price: "299", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", rating: 4.3, icon: <FaUserTie /> },
    { id: 404, title: "Water Bottles", price: "199", img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80", rating: 4.6, icon: <FaBoxOpen /> },
  ];

  const trendingProducts = [
    { id: 501, name: 'Performance Running Shoes', price: '3,499', oldPrice: '5,999', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', tag: 'Bestseller', icon: <FaRunning /> },
    { id: 502, name: 'Yoga Mat Premium', price: '1,299', oldPrice: '1,999', img: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80', tag: 'New', icon: <FaLeaf /> },
    { id: 503, name: 'Fitness Tracker Watch', price: '2,999', oldPrice: '4,499', img: 'https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=500&q=80', tag: 'Trending', icon: <FaHeart /> },
    { id: 504, name: 'Camping Backpack 50L', price: '2,499', oldPrice: '3,999', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80', tag: 'Sale', icon: <FaCampground /> },
  ];

  const shopBySport = [
    { sport: 'Cricket', img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80', items: '150+ Items', icon: <FaTrophy /> },
    { sport: 'Badminton', img: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&q=80', items: '80+ Items', icon: <FaTrophy /> },
    { sport: 'Swimming', img: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=600&q=80', items: '120+ Items', icon: <FaSwimmer /> },
    { sport: 'Cycling', img: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=80', items: '200+ Items', icon: <FaBicycle /> },
    { sport: 'Running', img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600&q=80', items: '180+ Items', icon: <FaRunning /> },
    { sport: 'Gym & Fitness', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80', items: '300+ Items', icon: <FaDumbbell /> },
  ];

  const customerReviews = [
    { name: 'Rahul Sharma', review: 'Amazing quality and fast delivery! My go-to store.', rating: 5, product: 'Running Shoes', icon: <FaUserCircle /> },
    { name: 'Priya Patel', review: 'Great variety and excellent customer service.', rating: 5, product: 'Yoga Mat', icon: <FaUserCircle /> },
    { name: 'Arjun Singh', review: 'Best prices in the market. Love the quality.', rating: 4, product: 'Cricket Kit', icon: <FaUserCircle /> },
  ];

  const accessories = [
    { id: 601, name: 'Sports Bags', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', price: '999', icon: <FaShoppingBag /> },
    { id: 602, name: 'Caps & Hats', img: 'https://images.unsplash.com/photo-1589831377283-33cb1cc6bd5d?w=600&q=80', price: '399', icon: <FaUserTie /> },
    { id: 603, name: 'Sports Socks', img: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600&q=80', price: '199', icon: <FaRunning /> },
    { id: 604, name: 'Water Bottles', img: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80', price: '299', icon: <FaBoxOpen /> },
  ];

  const discounts = [
    { id: 1, title: 'Mega Sale', discount: '70% OFF', category: 'All Gear', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', badge: 'Hot', icon: <FaFire /> },
    { id: 2, title: 'Clearance', discount: '60% OFF', category: 'Summer', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80', badge: 'Ltd', icon: <FaTags /> },
    { id: 3, title: 'Festive', discount: 'BOGO', category: 'Fitness', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80', badge: 'New', icon: <FaGift /> },
    { id: 4, title: 'Weekend', discount: '-20%', category: 'Camping', img: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=800&q=80', badge: 'Trend', icon: <FaCalendarAlt /> },
    { id: 5, title: 'Flash', discount: '40% OFF', category: 'Team', img: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80', badge: 'Fast', icon: <FaBolt /> },
  ];

  const afterSalesServices = [
    { id: 1, title: 'Fitness Equipment Repair', btn: 'BOOK NOW', img: 'https://media.licdn.com/dms/image/v2/D5612AQHQm8QwMQQzZQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1682110227410?e=2147483647&v=beta&t=88whjpdfRfwpNnn8AMBsbTL4R-TuGE1VD2MM7XOxlhE' },
    { id: 2, title: 'Racket Stringing', btn: 'BOOK NOW', img: 'https://www.shutterstock.com/shutterstock/videos/1012905524/thumb/1.jpg?ip=x480' },
    { id: 3, title: 'Buy Back', subtitle: 'Get a quote today', btn: 'Get a quote today', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', special: true },
    { id: 4, title: 'Free Expert Advice', subtitle: 'Assisted Shopping', btn: 'BOOK NOW', img: 'https://plus.unsplash.com/premium_photo-1682435566673-cedb75cd7459?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }
  ];

  // Auto-advance slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mainSlider.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Initialize recently viewed from local storage
  useEffect(() => {
    const storedRecent = localStorage.getItem('recentlyViewed');
    if (storedRecent) {
      setRecentlyViewed(JSON.parse(storedRecent));
    } else {
      // Dummy data fallback
      const dummyRecent = PRODUCTS.slice(0, 5).map(p => ({...p}));
      setRecentlyViewed(dummyRecent);
    }
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      
      {/* 1. Brands Ticker */}
      <Brands />

      {/* 3. Main Hero Slider */}
      <section className="relative bg-gradient-to-b from-white to-gray-50 pt-2 md:pt-2 pb-6 md:pb-10">
        <div className="container mx-auto px-4">
          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl md:shadow-2xl border border-gray-200">
            {mainSlider.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10"></div>
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex items-center px-6 md:px-16">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
                      <div className="p-1.5 md:p-2 bg-white/20 backdrop-blur-sm rounded-full text-sm md:text-base">
                        {slide.icon}
                      </div>
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-[10px] md:text-xs font-black px-3 py-1 md:px-4 md:py-2 rounded-full uppercase tracking-wider inline-block shadow-lg">
                        Limited Time Offer
                      </span>
                    </div>
                    <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 md:mb-4 leading-tight drop-shadow-2xl">
                      {slide.title}
                    </h1>
                    <p className="text-sm sm:text-lg md:text-2xl text-yellow-300 font-bold mb-4 md:mb-8 drop-shadow-lg flex items-center gap-2 md:gap-3">
                      <FaPercent className="text-base md:text-xl" /> {slide.subtitle}
                    </p>
                    <button 
                      onClick={() => handleCategoryClick(slide.linkCategory)}
                      className="group bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white px-6 py-3 md:px-10 md:py-4 rounded-full font-black text-sm md:text-lg transition-all transform hover:scale-105 hover:shadow-2xl flex items-center gap-2 md:gap-3 shadow-xl"
                    >
                      {slide.cta} 
                      <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <button 
              onClick={() => setCurrentSlide((currentSlide - 1 + mainSlider.length) % mainSlider.length)}
              className="absolute left-2 md:left-8 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 md:p-4 rounded-full z-30 transition-all shadow-xl hover:scale-110 border border-gray-200"
            >
              <FaChevronLeft className="text-gray-800 text-sm md:text-xl" />
            </button>
            <button 
              onClick={() => setCurrentSlide((currentSlide + 1) % mainSlider.length)}
              className="absolute right-2 md:right-8 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 md:p-4 rounded-full z-30 transition-all shadow-xl hover:scale-110 border border-gray-200"
            >
              <FaChevronRight className="text-gray-800 text-sm md:text-xl" />
            </button>

            <div className="absolute bottom-4 md:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 md:gap-3 z-30">
              {mainSlider.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`transition-all ${index === currentSlide ? 'w-6 md:w-10 h-2 md:h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full' : 'w-2 md:w-3 h-2 md:h-3 bg-white/50 hover:bg-white/75 rounded-full'} shadow-lg`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Navigation Banners */}
      <section className="container mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {[
            { title: "New Arrivals", icon: <FaBoxOpen />, sub: "Latest collection", bg: "from-purple-900/85 to-purple-600/50", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80", text: "text-purple-100", btn: "text-purple-900" },
            { title: "Premium", icon: <FaGem />, sub: "Pro gear", bg: "from-orange-900/85 to-orange-600/50", img: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80", text: "text-orange-100", btn: "text-orange-900" },
            { title: "Clearance", icon: <FaTags />, sub: "Up to 80% off", bg: "from-red-900/85 to-red-600/50", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80", text: "text-red-100", btn: "text-red-900" },
            { title: "Best Sellers", icon: <FaChartLine />, sub: "Top rated", bg: "from-blue-900/85 to-blue-600/50", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80", text: "text-blue-100", btn: "text-blue-900" }
          ].map((item, idx) => (
            <div key={idx} onClick={() => handleCategoryClick(item.title)} className="relative h-40 md:h-48 rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-500">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className={`absolute inset-0  ${item.bg} flex items-center justify-between px-4 md:px-6`}>
                <div>
                    <div className="flex items-center gap-2 md:gap-3 mb-1 md:mb-2">
                    <div className="p-1.5 md:p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                        <span className="text-base md:text-xl text-white">{item.icon}</span>
                    </div>
                    <h3 className="text-white text-lg md:text-xl font-black">{item.title}</h3>
                    </div>
                    <p className={`${item.text} text-xs md:text-sm`}>{item.sub}</p>
                </div>
                <div className={`bg-white ${item.btn} p-2 md:p-3 rounded-full group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                    <FaArrowRight className="text-base md:text-xl" />
                </div>
                </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Offer of the Day */}
      <section className="container mx-auto px-4 py-4 md:py-8 mt-2 md:mt-6">
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-xl md:shadow-2xl overflow-hidden border border-amber-300">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 md:gap-12">
            <div className="flex-1 text-white w-full">
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                  {offerOfTheDay.icon}
                </div>
                <span className="bg-gradient-to-r from-black/40 to-black/20 text-yellow-300 font-black px-3 py-1 md:px-4 md:py-2 rounded-full text-[10px] md:text-xs border border-yellow-300/30 whitespace-nowrap">
                  {offerOfTheDay.tag}
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-black mb-4 md:mb-6 leading-tight">{offerOfTheDay.title}</h2>
              <p className="text-sm md:text-base mb-6 md:mb-8 text-white/90 flex items-start gap-2">
                <FaInfoCircle className="mt-1 flex-shrink-0" /> {offerOfTheDay.description}
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 md:gap-8 mb-6 md:mb-8">
                <div>
                  <div className="text-3xl md:text-4xl font-black flex items-center gap-2">
                    ₹{offerOfTheDay.price}
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 mt-2">
                    <span className="text-sm md:text-base line-through opacity-75 flex items-center gap-1">
                      ₹{offerOfTheDay.originalPrice}
                    </span>
                    <span className="bg-white text-orange-600 font-black px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs shadow-lg">
                      {offerOfTheDay.discount} OFF
                    </span>
                  </div>
                </div>
                <div className="hidden sm:block h-12 w-px bg-white/30"></div>
                <div className="w-full sm:w-auto">
                  <div className="flex items-center gap-3 text-sm md:text-base mb-2">
                    <FaClock /> <span className="font-bold">{offerOfTheDay.expiry}</span>
                  </div>
                  <div className="w-full sm:w-64 bg-white/30 h-2 md:h-2.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full rounded-full w-3/4 shadow-inner"></div>
                  </div>
                  <div className="flex justify-between text-[10px] md:text-xs mt-1">
                    <span>Sold: 72%</span>
                    <span>Left: 28%</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button 
                  onClick={(e) => handleAddToCart(e, {
                    id: offerOfTheDay.id,
                    name: offerOfTheDay.title,
                    price: 5999,
                    img: offerOfTheDay.img,
                    category: 'Cricket'
                  })}
                  className="w-full sm:w-auto justify-center group bg-white text-orange-600 hover:bg-gray-100 px-6 py-3 md:px-8 md:py-4 rounded-xl font-black text-sm md:text-base transition-all transform hover:scale-105 shadow-xl flex items-center gap-3"
                >
                  <FaShoppingBag className="group-hover:scale-110 transition-transform" /> Buy Now
                </button>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button 
                      onClick={(e) => handleWishlistToggle(e, {
                        id: offerOfTheDay.id,
                        name: offerOfTheDay.title,
                        price: 5999,
                        img: offerOfTheDay.img
                      })}
                      className="flex-1 sm:flex-none justify-center group bg-transparent border-2 border-white text-white hover:bg-white/20 px-4 py-3 md:px-8 md:py-4 rounded-xl font-bold text-sm md:text-base transition-all flex items-center gap-2 md:gap-3"
                    >
                      {isWishlisted(offerOfTheDay.id) ? <FaHeart className="text-red-500" /> : <FaRegHeart />} 
                      <span className="hidden sm:inline">Wishlist</span>
                    </button>
                    <button className="flex-1 sm:flex-none justify-center group bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 px-4 py-3 md:px-8 md:py-4 rounded-xl font-bold text-sm md:text-base transition-all flex items-center gap-2 md:gap-3">
                      <FaShareAlt /> <span className="hidden sm:inline">Share</span>
                    </button>
                </div>
              </div>
            </div>
            
            <div className="relative w-full lg:w-2/5">
              <div className="relative rounded-2xl shadow-2xl overflow-hidden border-4 border-white max-h-[300px] lg:max-h-none">
                <img 
                  src={offerOfTheDay.img} 
                  alt={offerOfTheDay.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              <div className="absolute -bottom-3 -left-3 md:-bottom-4 md:-left-4 bg-white text-orange-600 p-2 md:p-4 rounded-2xl shadow-2xl border border-orange-200">
                <div className="text-center">
                  <div className="text-lg md:text-2xl font-black flex items-center justify-center gap-1 md:gap-2">
                    <FaExclamationTriangle /> <span className="hidden sm:inline">Limited</span>
                  </div>
                  <div className="text-[10px] md:text-xs font-bold mt-1">Stock Left</div>
                </div>
              </div>
              <div className="absolute -top-3 -right-3 md:-top-4 md:-right-4 bg-red-500 text-white p-2 md:p-3 rounded-full shadow-2xl">
                <FaFire className="text-lg md:text-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop by Category (Square Grid Layout) */}
      <section className="container mx-auto px-4 py-6 md:py-10 bg-white rounded-2xl md:rounded-3xl my-4 md:my-8 shadow-lg border border-gray-100">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <a href="/shop" className="text-blue-600 font-bold hover:underline flex items-center gap-1 md:gap-2 text-sm md:text-base">
            View All <FaArrowRight />
          </a>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-6">
          {sportsCategories.map((category, index) => (
            <div key={index} onClick={() => handleCategoryClick(category.name)} className="flex flex-col items-center group cursor-pointer">
              <div 
                className="w-full aspect-square bg-gray-200 rounded-lg flex items-center justify-center mb-3 overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:shadow-md relative"
                style={{ aspectRatio: '1/1' }}
              >
                <img 
                  src={category.img} 
                  alt={category.name} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
              </div>
              <span className="text-xs md:text-sm font-bold text-gray-800 group-hover:text-blue-600 transition-colors text-center leading-tight">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Hot Deals & Discounts Slider */}
      <section className="container mx-auto px-4 py-6 md:py-10">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl">
              <FaTag className="text-lg md:text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-black text-gray-800">Hot Deals</h2>
              <p className="text-gray-600 text-xs md:text-sm hidden sm:block">Limited time offers you can't miss</p>
            </div>
          </div>
          <button onClick={() => navigate('/shop')} className="text-blue-600 font-bold hover:underline flex items-center gap-1 md:gap-2 text-sm md:text-base">
            View All <FaArrowRight />
          </button>
        </div>
        
        <div className="relative">
          <div className="flex overflow-x-auto gap-4 md:gap-8 pb-4 md:pb-6 scrollbar-hide snap-x snap-mandatory px-1">
            {discounts.map((deal) => (
              <div
                key={deal.id}
                onClick={() => handleCategoryClick(deal.category)}
                className="min-w-[260px] md:min-w-[360px] bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 rounded-2xl md:rounded-3xl overflow-hidden border-2 border-red-200 hover:border-red-400 hover:shadow-2xl transition-all cursor-pointer group snap-start"
              >
                <div className="p-4 md:p-6">
                  <div className="flex items-start justify-between mb-4 md:mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                        <div className="p-1.5 md:p-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg">
                          <div className="text-white text-xs md:text-sm">{deal.icon}</div>
                        </div>
                        <span className="bg-gradient-to-r from-red-600 to-orange-600 text-white text-[10px] md:text-xs font-black px-2 py-1 md:px-3 md:py-1.5 rounded-full uppercase shadow-lg">
                          {deal.badge}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-black text-gray-800 mt-2 md:mt-3 mb-1 md:mb-2">{deal.title}</h3>
                      <p className="text-gray-600 text-xs md:text-sm font-semibold flex items-center gap-2">
                        <FaTags /> {deal.category}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl md:text-4xl font-black text-red-600 leading-tight">{deal.discount}</div>
                    </div>
                  </div>
                  <div className="h-32 md:h-48 relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg border border-gray-300">
                    <img
                      src={deal.img}
                      alt={deal.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 text-white font-bold text-xs md:text-base">
                      Shop Now <FaCaretRight className="inline ml-1 md:ml-2" />
                    </div>
                  </div>
                  <button className="mt-4 md:mt-6 w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-black py-2 md:py-3.5 rounded-lg md:rounded-xl transition-all transform group-hover:scale-[1.02] shadow-lg uppercase tracking-wide text-xs md:text-base flex items-center justify-center gap-2 md:gap-3">
                    <FaShoppingBag /> Grab Deal
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Explore by Categories */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-8 md:py-12 my-4 md:my-8 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6 md:mb-10">
            <h2 className="text-2xl md:text-4xl font-black text-gray-800 mb-2 md:mb-4">Explore by Categories</h2>
            <p className="text-sm md:text-lg text-gray-600 max-w-3xl mx-auto">Find exactly what you need</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-6">
            {exploreCategories.map((category, index) => (
              <div
                key={index}
                onClick={() => handleCategoryClick(category.name)}
                className="relative rounded-xl md:rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 md:hover:-translate-y-3 cursor-pointer h-40 md:h-64 group"
              >
                <img
                  src={category.img}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0  ${category.color} opacity-70 group-hover:opacity-90 transition-opacity`}></div>
                <div className="absolute inset-0 flex flex-col justify-end p-3 md:p-6 text-white">
                  <div className="flex items-center gap-2 md:gap-3 mb-1 md:mb-3">
                    <div className="p-1 md:p-2 bg-white/20 backdrop-blur-sm rounded-lg text-sm md:text-base">
                      {category.icon}
                    </div>
                    <h3 className="text-base md:text-xl font-black">{category.name}</h3>
                  </div>
                  <p className="text-[10px] md:text-xs font-semibold mb-2 md:mb-4 opacity-90 flex items-center gap-1 md:gap-2">
                    <FaBoxOpen /> {category.count}
                  </p>
                  <button className="hidden md:flex bg-white text-gray-800 font-bold text-xs py-2.5 px-5 rounded-full items-center gap-2 w-fit opacity-0 group-hover:opacity-100 transition-all transform translate-y-6 group-hover:translate-y-0 shadow-lg">
                    Shop Now <FaArrowRight className="text-xs" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Athlete/Expert Picks */}
      <section className="container mx-auto px-4 py-8 md:py-12 bg-gradient-to-br from-white via-blue-50 to-white rounded-3xl my-4 md:my-8 shadow-lg border border-blue-100">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-10 gap-4">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl">
              <FaMedal className="text-lg md:text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-black text-gray-800">Expert Picks</h2>
              <p className="text-gray-600 text-xs md:text-sm">Curated by sports professionals</p>
            </div>
          </div>
          <button onClick={() => navigate('/shop')} className="text-blue-600 font-bold hover:underline flex items-center gap-2 text-sm md:text-base">
            All Recommendations <FaArrowRight />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {expertPicks.map(pick => (
            <div key={pick.id} onClick={() => handleProductClick(pick.id)} className="bg-white rounded-2xl overflow-hidden shadow-lg md:shadow-xl hover:shadow-2xl transition-all border-2 border-transparent hover:border-blue-400 group cursor-pointer">
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img 
                  src={pick.img} 
                  alt={pick.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 md:top-4 md:left-4">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-[10px] md:text-xs font-black px-2 py-1 md:px-3 md:py-1.5 rounded-full shadow-lg flex items-center gap-2">
                    {pick.icon} {pick.badge}
                  </span>
                </div>
              </div>
              
              <div className="p-4 md:p-5">
                <h3 className="font-black text-gray-800 text-base md:text-lg mb-2 md:mb-3 leading-tight">{pick.name}</h3>
                <p className="text-gray-600 text-[10px] md:text-xs mb-3 md:mb-5 flex items-center gap-1 md:gap-2">
                  <FaInfoCircle /> {pick.note}
                </p>
                
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6 p-3 md:p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-white font-black text-sm md:text-base shadow-lg shrink-0">
                    {pick.expert.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-gray-800 text-sm md:text-base truncate">{pick.expert}</div>
                    <div className="text-[10px] md:text-xs text-gray-500 flex items-center gap-1 truncate">
                      <FaUserTie /> {pick.expertRole}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-lg md:text-xl font-black text-gray-900">₹{pick.price}</div>
                  <button onClick={(e) => handleAddToCart(e, pick)} className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold py-2 px-3 md:px-5 rounded-lg transition-all transform group-hover:scale-105 shadow-lg flex items-center gap-2 text-xs md:text-sm">
                    <FaShoppingCart /> <span className="hidden sm:inline">Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Trending Now */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-10 gap-3">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl animate-pulse">
              <FaChartLine className="text-lg md:text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-black text-gray-800">Trending Now</h2>
              <p className="text-gray-600 text-xs md:text-sm">What everyone is buying</p>
            </div>
          </div>
          <button onClick={() => navigate('/shop')} className="text-blue-600 font-bold hover:underline flex items-center gap-2 text-sm md:text-base">
            See All <FaArrowRight />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {trendingProducts.map((product, idx) => (
            <div key={idx} onClick={() => handleProductClick(product.id)} className="bg-white rounded-2xl overflow-hidden shadow-lg md:shadow-xl hover:shadow-2xl transition-all group cursor-pointer border border-gray-200">
              <div className="relative">
                <div className="absolute top-3 left-3 md:top-4 md:left-4 z-10">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] md:text-xs font-black px-2 py-1 md:px-3 md:py-1.5 rounded-full shadow-lg flex items-center gap-2">
                    {product.icon} {product.tag}
                  </span>
                </div>
                <div className="h-40 md:h-48 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 p-4"
                  />
                </div>
                <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 bg-white p-2 md:p-2.5 rounded-full shadow-lg border border-gray-200">
                  <button onClick={(e) => handleWishlistToggle(e, product)} className={`${isWishlisted(product.id) ? 'text-red-500' : 'text-blue-600 hover:text-blue-800'}`}>
                    {isWishlisted(product.id) ? <FaHeart className="text-base md:text-lg" /> : <FaRegHeart className="text-base md:text-lg" />}
                  </button>
                </div>
              </div>
              <div className="p-4 md:p-5">
                <h3 className="font-bold text-gray-800 text-sm md:text-base mb-2 md:mb-3 line-clamp-2 hover:text-blue-600 transition-colors">{product.name}</h3>
                <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                  <span className="text-lg md:text-xl font-black text-gray-900">₹{product.price}</span>
                  <span className="text-[10px] md:text-xs text-gray-400 line-through">₹{product.oldPrice}</span>
                  <span className="bg-green-100 text-green-800 text-[10px] md:text-xs font-bold px-1.5 py-0.5 rounded">
                    SAVE ₹{(parseInt(product.oldPrice.replace(/,/g, '')) - parseInt(product.price.replace(/,/g, ''))).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center text-yellow-500 text-[10px] md:text-xs mb-4 md:mb-6">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < 4 ? 'text-yellow-500' : 'text-gray-300'} />
                  ))}
                  <span className="text-gray-600 ml-2">(4.8)</span>
                </div>
                <button onClick={(e) => handleAddToCart(e, product)} className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold py-2 md:py-3 rounded-lg transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2 md:gap-3 text-sm">
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Budget Picks */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 md:py-12 my-4 md:my-8 border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-10 gap-3">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="p-2 md:p-3 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl">
                <FaMoneyBillWave className="text-lg md:text-2xl text-white" />
              </div>
              <div>
                <h2 className="text-xl md:text-3xl font-black text-gray-800 mb-1 md:mb-2">
                  Budget Picks
                </h2>
                <p className="text-gray-600 text-xs md:text-sm">Under ₹1,299</p>
              </div>
            </div>
            <a href="/shop" className="text-blue-600 font-bold hover:underline flex items-center gap-2 text-sm md:text-base">
              View All <FaArrowRight />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {budgetPicks.map((item, idx) => (
              <div key={idx} onClick={() => handleProductClick(item.id)} className="bg-white rounded-2xl md:rounded-3xl p-4 md:p-6 flex flex-col items-center text-center hover:shadow-2xl transition-all border-2 border-transparent hover:border-blue-400 cursor-pointer group transform hover:-translate-y-2">
                <div className="h-28 md:h-40 w-full mb-4 md:mb-6 overflow-hidden rounded-xl md:rounded-2xl bg-gradient-to-b from-gray-50 to-white p-3 md:p-5">
                  <div className="flex justify-center mb-2 md:mb-4">
                    <div className="p-1.5 md:p-2.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full">
                      <div className="text-white text-sm md:text-lg">{item.icon}</div>
                    </div>
                  </div>
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <h3 className="font-black text-gray-800 text-sm md:text-lg mb-2 md:mb-3">{item.title}</h3>
                <div className="flex items-center text-yellow-500 text-[10px] md:text-xs mb-3 md:mb-5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < Math.floor(item.rating) ? 'text-yellow-500' : 'text-gray-300'} />
                  ))}
                  <span className="text-gray-600 ml-1 md:ml-2">({item.rating})</span>
                </div>
                <p className="text-gray-500 text-[10px] md:text-xs uppercase font-bold tracking-wider mb-1 md:mb-2">From</p>
                <div className="text-xl md:text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3 md:mb-6">
                  ₹{item.price}
                </div>
                <button onClick={(e) => handleAddToCart(e, {id: item.id, name: item.title, price: item.price, img: item.img})} className="mt-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white text-[10px] md:text-xs font-bold py-2 md:py-2.5 px-4 md:px-6 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 transition-all transform md:translate-y-4 group-hover:translate-y-0 shadow-lg hover:shadow-xl flex items-center gap-2">
                  <FaShoppingCart /> Shop
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Shop by Sport - Large Cards */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-2xl md:text-4xl font-black text-gray-800 mb-2 md:mb-4">Shop by Sport</h2>
          <p className="text-sm md:text-lg text-gray-600 max-w-3xl mx-auto">Fuel your passion</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {shopBySport.map((sport, idx) => (
            <div key={idx} onClick={() => handleCategoryClick(sport.sport)} className="relative group overflow-hidden rounded-2xl md:rounded-3xl cursor-pointer h-60 md:h-80 shadow-lg md:shadow-xl hover:shadow-2xl transition-all border border-gray-200">
              <img 
                src={sport.img} 
                alt={sport.sport} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6 md:p-8">
                <div className="flex items-center gap-3 md:gap-4 mb-2 md:mb-4">
                  <div className="p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                    <div className="text-white text-lg md:text-xl">{sport.icon}</div>
                  </div>
                  <h3 className="text-white font-black text-xl md:text-3xl">{sport.sport}</h3>
                </div>
                <p className="text-white/90 font-semibold mb-3 md:mb-5 flex items-center gap-2 text-xs md:text-sm">
                  <FaBoxOpen /> {sport.items}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-400 font-bold text-sm md:text-base flex items-center gap-2">
                    <FaCaretRight /> Explore Now
                  </span>
                  <span className="bg-white text-black p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-x-6 group-hover:translate-x-0 shadow-lg">
                    <FaArrowRight className="text-xs md:text-base" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Best Selling Products (Using ProductCard Component) */}
      <section className="container mx-auto px-4 py-8 md:py-12 bg-white rounded-3xl my-4 md:my-8 shadow-lg border border-gray-200" id="featured-products">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-10 gap-3">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl">
              <FaChartLine className="text-lg md:text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-black text-gray-800 mb-1 md:mb-2">
                Best Selling
              </h2>
              <p className="text-gray-600 text-xs md:text-sm">Top customer picks</p>
            </div>
          </div>
          <Link to="/shop" className="text-blue-600 font-bold hover:underline flex items-center gap-2 text-sm md:text-base">
            View All <FaArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {PRODUCTS.slice(0, 8).map((product) => (
            <div key={product.id} onClick={() => handleProductClick(product.id)}>
                <ProductCard product={product} onAddToCart={(e) => handleAddToCart(e, product)} />
            </div>
          ))}
        </div>
        
        <div className="mt-8 md:mt-12 text-center">
          <Link to="/shop" className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-black py-3 md:py-4 px-8 md:px-12 rounded-full transition-all transform hover:scale-105 shadow-2xl uppercase tracking-wider text-sm md:text-base flex items-center gap-2 md:gap-3 mx-auto w-fit">
            <FaShoppingBag /> View All Products
          </Link>
        </div>
      </section>

      {/* 14. Recently Viewed */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="flex items-center justify-between mb-6 md:mb-10">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl">
              <FaEye className="text-lg md:text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-black text-gray-800">Recently Viewed</h2>
              <p className="text-gray-600 text-xs md:text-sm hidden sm:block">Continue where you left off</p>
            </div>
          </div>
          <button 
            onClick={() => {
              localStorage.removeItem('recentlyViewed');
              setRecentlyViewed([]);
            }}
            className="text-gray-500 hover:text-gray-700 text-[10px] md:text-xs font-bold flex items-center gap-1 md:gap-2 border border-gray-300 px-3 py-1 rounded-full"
          >
            <FaTrash /> Clear History
          </button>
        </div>
        
        {recentlyViewed.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {recentlyViewed.map(product => (
              <div key={product.id} onClick={() => handleProductClick(product.id)} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 group cursor-pointer flex flex-col h-full">
                <div className="relative h-48 w-full bg-gray-50 p-4">
                  <img 
                    src={product.img} 
                    alt={product.title || product.name} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute bottom-3 right-3 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button onClick={(e) => handleAddToCart(e, product)} className="bg-blue-600 text-white p-2.5 rounded-full shadow-lg hover:bg-blue-700">
                      <FaShoppingCart className="text-xs" />
                    </button>
                  </div>
                </div>
                
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-1">{product.title || product.name}</h3>
                  <div className="mt-auto">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-gray-900 text-base">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                         <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-yellow-400 text-xs">
                      <FaStar /> <span className="text-gray-500 font-medium ml-1">4.5</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 md:py-12 bg-gray-100 rounded-3xl border border-gray-200">
            <div className="inline-flex p-4 md:p-6 bg-gradient-to-r from-gray-300 to-gray-400 rounded-full mb-4 md:mb-6">
              <FaEye className="text-2xl md:text-4xl text-white" />
            </div>
            <h3 className="text-lg md:text-xl font-bold text-gray-700 mb-2 md:mb-4">No Recently Viewed Items</h3>
            <p className="text-gray-600 mb-6 md:mb-8 max-w-md mx-auto text-xs md:text-sm">Start browsing our products!</p>
            <Link to="/shop" className="text-blue-600 font-bold hover:underline text-sm md:text-base flex items-center justify-center gap-2">
              <FaShoppingCart /> Start Shopping
            </Link>
          </div>
        )}
      </section>

     {/* 15. You Might Also Like */}
     <section className="container mx-auto px-4 py-8 md:py-12 bg-gradient-to-r from-purple-50 via-pink-50 to-purple-50 rounded-3xl my-4 md:my-8 shadow-lg border border-purple-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-10 gap-3">
        <div className="flex items-center gap-3 md:gap-4">
          <div>
            <h2 className="text-xl md:text-3xl font-black text-gray-800">You Might Like</h2>
            <p className="text-gray-600 text-xs md:text-sm">Personalized recommendations</p>
          </div>
        </div>
        <button onClick={() => navigate('/shop')} className="text-purple-600 font-bold hover:underline flex items-center gap-2 text-sm md:text-base">
          Refresh Suggestions <FaArrowRight />
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {recommendations.map(item => (
          <div key={item.id} onClick={() => handleProductClick(item.id)} className="bg-white rounded-2xl p-3 md:p-4 hover:shadow-2xl transition-all cursor-pointer group border border-gray-200 flex flex-col h-full">
            <div className="relative h-48 w-full mb-4 bg-gray-50 rounded-xl overflow-hidden">
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-contain p-2 mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
              />
              <span className="absolute top-2 right-2 bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md z-10">
                {item.match} match
              </span>
               <div className="absolute top-2 left-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full text-purple-600 shadow-sm z-10">
                  <div className="text-xs">{item.icon}</div>
               </div>
            </div>
            
            <div className="flex-1 flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1 mb-1">
                <FaTags className="text-[9px]" /> {item.category}
              </span>
              <h3 className="font-bold text-gray-800 text-sm mb-3 leading-tight min-h-[2.5rem] line-clamp-2">{item.name}</h3>
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
                <div className="text-lg font-black text-gray-900">₹{item.price}</div>
                <button onClick={(e) => handleAddToCart(e, {id: item.id, name: item.name, price: item.price, img: item.img})} className="bg-purple-100 text-purple-600 hover:bg-purple-600 hover:text-white p-2 rounded-full transition-all duration-300">
                  <FaShoppingBag className="text-sm" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

      {/* 17. Services Strip */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-8 md:py-12 shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <FaShippingFast />, title: "Free Shipping", sub: "Orders > ₹999" },
              { icon: <FaUndo />, title: "Easy Returns", sub: "30 Day policy" },
              { icon: <FaShieldAlt />, title: "Secure Payment", sub: "100% Secure" },
              { icon: <FaHeadset />, title: "24/7 Support", sub: "Expert help" }
            ].map((srv, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                    <div className="bg-white/20 backdrop-blur-sm p-4 md:p-6 rounded-2xl md:rounded-3xl mb-4 md:mb-6 group-hover:bg-white/30 transition-all group-hover:scale-110 duration-500 shadow-xl">
                        <span className="text-2xl md:text-4xl">{srv.icon}</span>
                    </div>
                    <h4 className="font-black text-sm md:text-lg mb-1 md:mb-2">{srv.title}</h4>
                    <p className="text-white/90 text-xs md:text-sm">{srv.sub}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* 18. Customer Reviews */}
      <section className="container mx-auto px-4 py-10 md:py-16">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full mb-6 md:mb-8">
            <FaStar className="text-2xl md:text-3xl text-white" />
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-gray-800 mb-4 md:mb-6">What Customers Say</h2>
          <p className="text-sm md:text-lg text-gray-600 max-w-3xl mx-auto">Join thousands of happy athletes</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {customerReviews.map((review, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 rounded-3xl shadow-lg md:shadow-2xl hover:shadow-3xl transition-all border-2 border-gray-100 hover:border-blue-400">
              <div className="flex items-center text-yellow-500 text-lg md:text-xl mb-4 md:mb-6">
                {[...Array(review.rating)].map((_, i) => <FaStar key={i} />)}
              </div>
              <p className="text-gray-700 text-sm md:text-base mb-6 md:mb-8 italic leading-relaxed">"{review.review}"</p>
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-10 h-10 md:w-14 md:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-black text-lg md:text-xl shadow-xl shrink-0">
                  {review.icon}
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-base md:text-lg">{review.name}</h4>
                  <p className="text-gray-500 flex items-center gap-2 mt-1 text-[10px] md:text-sm">
                    <FaShoppingBag /> {review.product}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 19. Video Banner */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="relative h-[300px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl group border-2 border-gray-200">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600&q=80" 
            alt="Our Story"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex items-center justify-center">
            <div className="text-center text-white px-4 md:px-8 max-w-4xl">
              <h2 className="text-2xl md:text-5xl font-black mb-4 md:mb-6 leading-tight">Your Sports Journey Starts Here</h2>
              <p className="text-sm md:text-2xl mb-6 md:mb-10 text-white/90">Discover quality equipment for every athlete</p>
              <button className="group bg-white text-gray-900 hover:bg-gray-100 px-8 py-3 md:px-12 md:py-5 rounded-full font-black text-sm md:text-lg transition-all transform hover:scale-105 flex items-center gap-3 md:gap-4 mx-auto shadow-2xl">
                <FaPlay className="group-hover:scale-110 transition-transform text-xs md:text-base" /> Watch Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 20. Accessories Grid */}
      <section className="container mx-auto px-4 py-10 md:py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 md:mb-12 gap-3">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-xl">
              <FaBoxOpen className="text-lg md:text-2xl text-white" />
            </div>
            <div>
              <h2 className="text-xl md:text-3xl font-black text-gray-800">Complete Your Style</h2>
              <p className="text-gray-600 text-xs md:text-sm">Essential accessories</p>
            </div>
          </div>
          <button onClick={() => handleCategoryClick("Accessories")} className="text-blue-600 font-bold hover:underline flex items-center gap-2 text-sm md:text-base">
            View All <FaArrowRight />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {accessories.map((item, i) => (
            <div key={i} onClick={() => handleCategoryClick("Accessories")} className="relative group overflow-hidden rounded-2xl md:rounded-3xl cursor-pointer h-60 md:h-72 shadow-xl hover:shadow-2xl transition-all border border-gray-200">
              <img 
                src={item.img} 
                alt={item.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4 md:p-6">
                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-lg">
                    <div className="text-white text-base md:text-lg">{item.icon}</div>
                  </div>
                  <h3 className="text-white font-black text-lg md:text-xl">{item.name}</h3>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-400 font-black text-base md:text-lg">₹{item.price}+</span>
                  <span className="bg-white text-black p-2 md:p-3 rounded-full opacity-100 md:opacity-0 group-hover:opacity-100 transition-all transform md:translate-x-6 group-hover:translate-x-0 shadow-lg">
                    <FaArrowRight className="text-xs md:text-base" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 22. After Sales Services */}
      <section className="container mx-auto px-4 py-8 md:py-12 mb-8">
        <h2 className="text-xl md:text-3xl font-black text-gray-800 mb-6 uppercase">After Sales Services</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {afterSalesServices.map((service) => (
            <div key={service.id} className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer" onClick={() => navigate('/after-sales')}>
              <img 
                src={service.img} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute inset-0 flex flex-col justify-end items-center p-6 text-center">
                {service.subtitle && (
                  <span className="text-gray-300 text-sm font-medium mb-1">{service.subtitle}</span>
                )}
                {service.special ? (
                   <h3 className="text-4xl font-black text-green-400 mb-4 leading-none uppercase">
                     Buy <br/> Back
                   </h3>
                ) : (
                   <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                )}
                
                <button className="bg-blue-700 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-full text-sm transition-colors uppercase">
                  {service.btn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;