// Header.jsx
import React, { useState, useEffect, useRef } from "react";
import sportsLogo from "../assets/Sportshublogo.png";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useFilter } from "../context/FilterContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext"; 
import AllSportsMenu from "./AllSportsMenu";
import {
  FaUserCircle, FaChevronDown, FaShoppingCart, FaGlobe, FaEllipsisV,
  FaBoxOpen, FaHeart, FaInfoCircle, FaPhoneAlt, FaQuestionCircle,
  FaFileContract, FaShieldAlt, FaTimes, FaSearch, FaFire, FaStar,
  FaShoppingBag, FaUserPlus, FaMicrophone, FaBars, FaRegHeart,
  FaCheck, FaSignOutAlt, FaCog, FaUser, FaHome, FaMapMarkerAlt,
} from "react-icons/fa";
import { PRODUCTS } from "../data/products";

const Header = () => {
  const navigate = useNavigate();
  
  // --- CONTEXT HOOKS ---
  const { cartCount } = useCart();
  const { user, logout } = useAuth(); 
  const { wishlist } = useWishlist(); 
  const { updateFilter } = useFilter();

  // --- LOCAL STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [trendingSearches, setTrendingSearches] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [pincode, setPincode] = useState("800001");
  const [showPincodeInput, setShowPincodeInput] = useState(false);
  const [isMobileScrolled, setIsMobileScrolled] = useState(false);

  // --- REFS ---
  const languageRef = useRef(null);
  const moreMenuRef = useRef(null);
  const mobileMoreMenuRef = useRef(null); 
  const loginDropdownRef = useRef(null);
  const searchRef = useRef(null);
  const pincodeRef = useRef(null);

  // --- DATA ---
  const trendingSearchesData = [
    "Rain Coats", "Shoes For Men", "Cycles", "Bags", "Jackets",
    "Yoga Mat", "Trackpants", "Badminton Racket", "Tshirts For Men",
    "Gym Equipments", "Tent", "Football",
  ];

  // --- EFFECTS ---
  useEffect(() => {
    setTrendingSearches(trendingSearchesData);
    const popular = [...PRODUCTS]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4)
      .map((product) => ({
        ...product,
        reviews: Math.floor(Math.random() * 10000) + 1000,
      }));
    setPopularProducts(popular);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 768) {
        setIsMobileScrolled(window.scrollY > 60);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageRef.current && !languageRef.current.contains(event.target)) setIsLanguageOpen(false);
      if (loginDropdownRef.current && !loginDropdownRef.current.contains(event.target)) setShowLoginDropdown(false);
      if (searchRef.current && !searchRef.current.contains(event.target)) setShowSearchSuggestions(false);
      if (pincodeRef.current && !pincodeRef.current.contains(event.target)) setShowPincodeInput(false);
      
      // Manage 3-dot menus for both mobile and desktop
      const clickedInDesktopMenu = moreMenuRef.current && moreMenuRef.current.contains(event.target);
      const clickedInMobileMenu = mobileMoreMenuRef.current && mobileMoreMenuRef.current.contains(event.target);
      if (!clickedInDesktopMenu && !clickedInMobileMenu) {
        setIsMoreMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- HANDLERS ---
  const handleSearchClick = () => {
    setShowSearchSuggestions(true);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      updateFilter("search", searchQuery);
      setShowSearchSuggestions(false);
      navigate("/");
      setTimeout(() => {
        const productsSection = document.getElementById("featured-products");
        if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const handleSearchSelect = (query) => {
    setSearchQuery(query);
    setShowSearchSuggestions(false);
    updateFilter("search", query);
    navigate("/");
    setTimeout(() => {
        const productsSection = document.getElementById("featured-products");
        if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleVoiceSearch = () => {
    alert("Voice search listening..."); 
  };

  const handlePincodeSubmit = (e) => {
    e.preventDefault();
    if (pincode.length === 6 && /^\d{6}$/.test(pincode)) {
      setShowPincodeInput(false);
      localStorage.setItem("userPincode", pincode);
      alert(`Pincode set to: ${pincode}`);
    } else {
      alert("Please enter valid 6-digit pincode");
    }
  };

  const languages = ["English", "हिंदी"];

  // --- SUB COMPONENTS ---

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) stars.push(<FaStar key={i} className="text-yellow-500" />);
      else if (i === Math.ceil(rating) && rating % 1 > 0) stars.push(<FaStar key={i} className="text-yellow-500 opacity-60" />);
      else stars.push(<FaStar key={i} className="text-gray-300" />);
    }
    return stars;
  };

  const SearchSuggestionsDropdown = () => (
    <div className={`absolute top-full mt-1 left-0 right-0 bg-white rounded-lg shadow-lg z-[1100] max-h-[500px] overflow-y-auto ${window.innerWidth < 768 ? 'p-3' : 'p-4'}`}>
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-2 mb-3 md:mb-4 text-xs md:text-sm font-semibold text-gray-900">
          <FaFire className="text-orange-500 text-sm md:text-base" /> TRENDING SEARCHES
        </div>
        <div className="grid grid-cols-2 gap-2">
          {trendingSearches.map((item, index) => (
            <div key={index} className="bg-gray-50 p-2 rounded-lg text-xs text-gray-600 cursor-pointer hover:bg-gray-100 hover:text-blue-600 border border-transparent hover:border-blue-600" onClick={() => handleSearchSelect(item)}>
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="mb-4 md:mb-6">
        <div className="flex items-center gap-2 mb-3 md:mb-4 text-xs md:text-sm font-semibold text-gray-900">
          <FaStar className="text-yellow-500 text-sm md:text-base" /> Most Popular
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
          {popularProducts.map((product) => (
            <div key={product.id} className="bg-gray-50 p-2 rounded-lg cursor-pointer hover:bg-gray-100 flex gap-2" onClick={() => handleSearchSelect(product.title)}>
              <img src={product.img} alt={product.title} className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover" />
              <div className="flex-1">
                <div className="font-semibold text-xs text-gray-900 line-clamp-2">{product.title}</div>
                <div className="flex items-center gap-1 my-1">{renderStars(product.rating)}</div>
                <div className="font-bold text-xs md:text-sm text-gray-900">₹{product.price.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const LanguageDropdown = () => (
    <div className="absolute top-full mt-1 right-0 bg-white rounded-lg shadow-lg min-w-[160px] z-[1100] py-2">
      {languages.map((lang) => (
        <div key={lang} className={`px-3 py-2 cursor-pointer hover:bg-gray-100 flex items-center justify-between text-sm ${selectedLanguage === lang ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-800"}`} onClick={() => { setSelectedLanguage(lang); setIsLanguageOpen(false); }}>
          {lang}
          {selectedLanguage === lang && <FaCheck className="text-blue-600" size={12} />}
        </div>
      ))}
    </div>
  );

  const MoreMenuDropdown = () => (
    <div className="absolute top-full mt-1 right-0 bg-white rounded-lg shadow-lg min-w-[200px] z-[1100] py-2">
      
      {/* MOBILE ONLY: User controls inside 3-dot menu */}
      <div className="block lg:hidden">
        {user ? (
          <>
            <div className="px-4 py-3 border-b border-gray-100 bg-gray-50 mb-1">
              <p className="font-bold text-sm text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
            <Link to="/profile" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm" onClick={() => setIsMoreMenuOpen(false)}>
              <FaUser className="text-gray-400" size={14} /> My Profile
            </Link>
            <Link to="/orders" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm" onClick={() => setIsMoreMenuOpen(false)}>
              <FaBoxOpen className="text-gray-400" size={14} /> My Orders
            </Link>
            <div className="border-t border-gray-100 my-1"></div>
          </>
        ) : (
          <>
            <Link to="/login" className="flex items-center gap-3 px-4 py-2 text-blue-600 hover:bg-gray-50 text-sm font-semibold" onClick={() => setIsMoreMenuOpen(false)}>
              <FaUserCircle className="text-blue-600" size={14} /> Login
            </Link>
            <Link to="/signup" className="flex items-center gap-3 px-4 py-2 text-orange-500 hover:bg-gray-50 text-sm font-semibold" onClick={() => setIsMoreMenuOpen(false)}>
              <FaUserPlus className="text-orange-500" size={14} /> Sign Up
            </Link>
            <div className="border-t border-gray-100 my-1"></div>
          </>
        )}
      </div>

      {/* STANDARD LINKS */}
      <Link to="/about" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm" onClick={() => setIsMoreMenuOpen(false)}>
        <FaInfoCircle className="text-gray-400" size={14} /> About Us
      </Link>
      <Link to="/contact" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm" onClick={() => setIsMoreMenuOpen(false)}>
        <FaPhoneAlt className="text-gray-400" size={14} /> Contact Us
      </Link>
      <Link to="/help" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm" onClick={() => setIsMoreMenuOpen(false)}>
        <FaQuestionCircle className="text-gray-400" size={14} /> Help Center
      </Link>
      <div className="border-t border-gray-100 my-1"></div>
      <Link to="/terms" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm" onClick={() => setIsMoreMenuOpen(false)}>
        <FaFileContract className="text-gray-400" size={14} /> Terms
      </Link>
      <Link to="/privacy" className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-50 text-sm" onClick={() => setIsMoreMenuOpen(false)}>
        <FaShieldAlt className="text-gray-400" size={14} /> Privacy
      </Link>

      {/* MOBILE ONLY: Logout button */}
      <div className="block lg:hidden">
        {user && (
          <>
            <div className="border-t border-gray-100 my-1"></div>
            <button 
              className="flex w-full items-center gap-3 px-4 py-2 text-red-600 hover:bg-red-50 text-sm text-left font-semibold" 
              onClick={() => { logout(); setIsMoreMenuOpen(false); }}
            >
              <FaSignOutAlt className="text-red-500" size={14} /> Logout
            </button>
          </>
        )}
      </div>
    </div>
  );

  const MobilePincodeDropdown = () => (
    <div className="relative" ref={pincodeRef}>
      <button className="flex items-center gap-1.5 text-xs text-gray-700 hover:text-blue-600 transition-colors px-2 py-1 bg-gray-100 rounded-md" onClick={() => setShowPincodeInput(!showPincodeInput)}>
        <FaMapMarkerAlt className="text-blue-600" size={12} />
        <span>{pincode}</span>
        <FaChevronDown size={8} />
      </button>
      {showPincodeInput && (
        <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-3 w-64 z-[1100]">
          <p className="text-xs font-medium mb-2">Enter your pincode</p>
          <form onSubmit={handlePincodeSubmit} className="flex gap-2">
            <input type="text" maxLength={6} value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))} placeholder="6-digit pincode" className="flex-1 border border-gray-300 rounded px-3 py-2 text-xs focus:border-blue-500 outline-none" />
            <button type="submit" className="bg-blue-600 text-white px-3 py-2 rounded text-xs hover:bg-blue-700">Apply</button>
          </form>
        </div>
      )}
    </div>
  );

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[1000] bg-white shadow-md transition-all duration-300`}>
        
        {/* --- MOBILE VIEW --- */}
        <div className="lg:hidden">
          {isMobileScrolled ? (
            <div className="flex items-center justify-between px-2 sm:px-4 py-2 bg-white border-b border-gray-200 relative z-[1050]">
              
              {/* FIX: Set highest z-index here so AllSportsMenu overlaps everything below it */}
              <div className="flex items-center relative z-[1200]">
                <div className="scale-90 origin-left">
                  <AllSportsMenu />
                </div>
              </div>

              <div className="flex-1 mx-2 sm:mx-3 max-w-md relative z-[1100]" ref={searchRef}>
                <div className="relative">
                  <form onSubmit={handleSearch} className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs sm:text-sm" />
                    <input className="w-full bg-gray-100 border border-gray-300 py-1.5 sm:py-2 pl-8 sm:pl-9 pr-8 sm:pr-9 rounded-full text-xs outline-none focus:border-blue-500" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onFocus={handleSearchClick} />
                    <FaMicrophone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs sm:text-sm cursor-pointer" onClick={handleVoiceSearch} />
                  </form>
                  {showSearchSuggestions && <SearchSuggestionsDropdown />}
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 relative z-[1100]">
                <Link to="/cart" className="relative p-1">
                  <FaShoppingCart className="text-[18px] sm:text-xl text-gray-800" />
                  {cartCount > 0 && <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">{cartCount}</span>}
                </Link>
                <Link to="/wishlist" className="relative p-1">
                  <FaRegHeart className="text-[18px] sm:text-xl text-gray-800" />
                  {wishlist.length > 0 && <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">{wishlist.length}</span>}
                </Link>
                <div className="relative" ref={mobileMoreMenuRef}>
                  <button className="p-1" onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}>
                    <FaEllipsisV className="text-[18px] sm:text-xl text-gray-800" />
                  </button>
                  {isMoreMenuOpen && <MoreMenuDropdown />}
                </div>
              </div>

            </div>
          ) : (
            <>
              {/* TOP MOBILE BAR (Unscrolled) */}
              <div className="flex items-center justify-between px-2 sm:px-4 py-2 border-b border-gray-200 relative z-[1050]">
                
                {/* FIX: Set highest z-index here so AllSportsMenu overlaps everything below it */}
                <div className="flex items-center relative z-[1200]">
                  <div className="scale-90 origin-left">
                    <AllSportsMenu />
                  </div>
                </div>
                
                <Link to="/" className="flex-1 flex justify-center relative z-[1100]">
                  <img src={sportsLogo} alt="Sports Hub Logo" className="h-7 sm:h-9 object-contain" />
                </Link>

                <div className="flex items-center gap-1.5 sm:gap-2 relative z-[1100]">
                  <Link to="/cart" className="relative p-1">
                    <FaShoppingCart className="text-[18px] sm:text-xl text-gray-800" />
                    {cartCount > 0 && <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">{cartCount}</span>}
                  </Link>
                  <Link to="/wishlist" className="relative p-1">
                    <FaRegHeart className="text-[18px] sm:text-xl text-gray-800" />
                    {wishlist.length > 0 && <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">{wishlist.length}</span>}
                  </Link>
                  <div className="relative" ref={mobileMoreMenuRef}>
                    <button className="flex items-center p-1 text-gray-800" onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}>
                      <FaEllipsisV className="text-[18px] sm:text-xl" />
                    </button>
                    {isMoreMenuOpen && <MoreMenuDropdown />}
                  </div>
                </div>

              </div>

              {/* Pincode & Search Sections (Rendered Below - lower z-index ensures they stay underneath dropdown) */}
              <div className="flex items-center justify-center px-4 py-2 bg-gray-50 border-b border-gray-200 relative z-[1040]">
                <MobilePincodeDropdown />
              </div>
              <div className="px-4 py-3 bg-gray-50 relative z-[1030]">
                <div className="relative" ref={searchRef}>
                  <form onSubmit={handleSearch} className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-base" />
                    <input className="w-full bg-white border border-blue-600 py-2 pl-10 pr-10 rounded-lg text-sm outline-none" placeholder='Search for "Jackets"' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onClick={handleSearchClick} onFocus={handleSearchClick} />
                    <FaMicrophone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-base cursor-pointer hover:text-blue-600" onClick={handleVoiceSearch} />
                  </form>
                  {showSearchSuggestions && <SearchSuggestionsDropdown />}
                </div>
              </div>
            </>
          )}
        </div>

        {/* --- DESKTOP VIEW --- */}
        <div className="hidden lg:block max-w-[1900px] mx-auto px-4 md:px-6 2xl:px-8 py-2 md:py-3 2xl:py-4">
          <div className="flex items-center justify-between gap-4 md:gap-6 2xl:gap-8">
            <div className="flex items-center"><AllSportsMenu /></div>
            <div className="flex-1 flex items-center gap-4 md:gap-6 2xl:gap-8">
              <Link to="/" className="flex items-center"><img src={sportsLogo} alt="Sports Hub Logo" className="h-10 md:h-12 2xl:h-14 object-contain" /></Link>
              <div className="flex-1 max-w-md lg:max-w-lg xl:max-w-2xl 2xl:max-w-3xl" ref={searchRef}>
                <div className="relative">
                  <form onSubmit={handleSearch} className="relative">
                    <FaSearch className="absolute left-3 md:left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm" />
                    <input className="w-full bg-gray-100 border border-transparent py-2 md:py-2.5 2xl:py-3 pl-9 md:pl-10 2xl:pl-12 pr-9 md:pr-10 2xl:pr-12 rounded-lg text-xs md:text-sm outline-none hover:bg-white focus:bg-white focus:border-blue-600" placeholder='Search for "Jackets"' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onClick={handleSearchClick} onFocus={handleSearchClick} />
                    <FaMicrophone className="absolute right-3 md:right-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm cursor-pointer hover:text-blue-600" onClick={handleVoiceSearch} />
                  </form>
                  {showSearchSuggestions && <SearchSuggestionsDropdown />}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3 2xl:gap-4">
              <div className="relative" ref={pincodeRef}>
                <button className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-blue-600 transition-colors" onClick={() => setShowPincodeInput(!showPincodeInput)}>
                  <FaMapMarkerAlt className="text-gray-600" /><span>{pincode}</span><FaChevronDown size={10} />
                </button>
                {showPincodeInput && (
                  <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-4 w-72 z-[1100]">
                    <p className="text-sm font-medium mb-3">Enter your pincode </p>
                    <form onSubmit={handlePincodeSubmit} className="flex gap-2">
                      <input type="text" maxLength={6} value={pincode} onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))} placeholder="6-digit pincode" className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none" />
                      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">Apply</button>
                    </form>
                  </div>
                )}
              </div>
              
              <div className="relative" ref={loginDropdownRef}>
                {!user ? (
                  <>
                    <button className="flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-lg hover:bg-gray-100 font-medium text-gray-800 text-xs md:text-sm" onClick={() => setShowLoginDropdown(!showLoginDropdown)} onMouseEnter={() => setShowLoginDropdown(true)}>
                      <FaUserCircle size={14} className="md:size-[16px]" /><span className="hidden md:inline">Login</span><FaChevronDown size={8} className="hidden md:inline" />
                    </button>
                    {showLoginDropdown && (
                      <div className="absolute top-full mt-1 right-0 bg-white rounded-lg shadow-lg border border-gray-200 min-w-[200px] md:min-w-[240px] z-[1100] p-3 md:p-4" onMouseLeave={() => setShowLoginDropdown(false)}>
                        <div className="space-y-2 mb-3">
                          <Link to="/login" className="w-full px-3 md:px-4 py-2 border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white flex items-center justify-center gap-2 text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaUserCircle size={14} className="md:size-[16px]" />Login</Link>
                          <Link to="/signup" className="w-full px-3 md:px-4 py-2 bg-orange-500 border border-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 flex items-center justify-center gap-2 text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaUserPlus size={14} className="md:size-[16px]" />Sign Up</Link>
                        </div>
                        <div className="relative my-2"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div><div className="relative flex justify-center"><span className="px-2 bg-white text-gray-500 text-xs">OR</span></div></div>
                        <div className="space-y-1">
                          <Link to="/profile" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaUserCircle className="text-gray-500 md:size-[14px]" size={12} /><span>My Profile</span></Link>
                          <Link to="/orders" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaBoxOpen className="text-gray-500 md:size-[14px]" size={12} /><span>Orders</span></Link>
                          <Link to="/wishlist" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaHeart className="text-gray-500 md:size-[14px]" size={12} /><span>Wishlist</span></Link>
                          <Link to="/help" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaQuestionCircle className="text-gray-500 md:size-[14px]" size={12} /><span>Help Center</span></Link>
                          <button className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-red-600 hover:bg-red-50 rounded-lg w-full text-left text-xs md:text-sm" onClick={() => { logout(); setShowLoginDropdown(false); }}><FaSignOutAlt className="text-red-500 md:size-[14px]" size={12} /><span>Logout</span></button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <button className="flex items-center gap-1 md:gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-lg hover:bg-gray-100 font-medium text-gray-800 text-xs md:text-sm" onClick={() => setShowLoginDropdown(!showLoginDropdown)} onMouseEnter={() => setShowLoginDropdown(true)}>
                      <FaUserCircle size={14} className="md:size-[16px]" /><span className="hidden md:inline truncate max-w-[80px]">{user.name.split(" ")[0]}</span><FaChevronDown size={8} className="hidden md:inline" />
                    </button>
                    {showLoginDropdown && (
                      <div className="absolute top-full mt-1 right-0 bg-white rounded-lg shadow-lg border border-gray-200 min-w-[200px] md:min-w-[240px] z-[1100] p-3 md:p-4" onMouseLeave={() => setShowLoginDropdown(false)}>
                        <div className="flex items-center gap-2 md:gap-3 mb-3 pb-3 border-b border-gray-200">
                          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden bg-gray-100">{user.avatar ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" /> : <FaUserCircle size={32} className="text-gray-400 w-full h-full" />}</div>
                          <div><h4 className="font-medium text-gray-900 text-sm">{user.name}</h4><p className="text-xs text-gray-600 truncate max-w-[150px]">{user.email}</p></div>
                        </div>
                        <div className="space-y-1">
                          <Link to="/profile" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaUserCircle className="text-gray-500 md:size-[14px]" size={12} /><span>My Profile</span></Link>
                          <Link to="/orders" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaBoxOpen className="text-gray-500 md:size-[14px]" size={12} /><span>Orders</span></Link>
                          <Link to="/wishlist" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaHeart className="text-gray-500 md:size-[14px]" size={12} /><span>Wishlist</span></Link>
                          <Link to="/help" className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm" onClick={() => setShowLoginDropdown(false)}><FaQuestionCircle className="text-gray-500 md:size-[14px]" size={12} /><span>Help Center</span></Link>
                          <button className="flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 text-red-600 hover:bg-red-50 rounded-lg w-full text-left text-xs md:text-sm" onClick={() => { logout(); setShowLoginDropdown(false); }}><FaSignOutAlt className="text-red-500 md:size-[14px]" size={12} /><span>Logout</span></button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <Link to="/wishlist" className="flex items-center gap-1 px-2 md:px-3 py-1.5 md:py-2 rounded-lg hover:bg-gray-100 font-medium text-gray-800 text-xs md:text-sm relative">
                <FaRegHeart size={14} className="md:size-[16px]" /><span className="hidden md:inline">Wishlist</span>
                {wishlist.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] md:text-xs rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center">{wishlist.length}</span>}
              </Link>

              <Link to="/cart" className="flex items-center gap-1 px-2 md:px-3 py-1.5 md:py-2 rounded-lg hover:bg-gray-100 font-medium text-gray-800 text-xs md:text-sm relative">
                <FaShoppingCart size={14} className="md:size-[16px]" /><span className="hidden md:inline">Cart</span>
                {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] md:text-xs rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center">{cartCount}</span>}
              </Link>
              
              <div className="relative" ref={languageRef}>
                <button className="flex items-center gap-1 px-2 md:px-3 py-1.5 md:py-2 rounded-lg hover:bg-gray-100 font-medium text-gray-800 text-xs md:text-sm" onClick={() => setIsLanguageOpen(!isLanguageOpen)}>
                  <FaGlobe size={12} className="md:size-[14px]" /><span className="hidden md:inline">{selectedLanguage}</span>
                </button>
                {isLanguageOpen && <LanguageDropdown />}
              </div>
              <div className="relative" ref={moreMenuRef}>
                <button className="flex items-center px-2 md:px-3 py-1.5 md:py-2 rounded-lg hover:bg-gray-100 text-gray-800" onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}>
                  <FaEllipsisV size={14} className="md:size-[16px]" />
                </button>
                {isMoreMenuOpen && <MoreMenuDropdown />}
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="h-[148px] lg:h-20 md:h-16 2xl:h-20"></div>
    </>
  );
};

export default Header;