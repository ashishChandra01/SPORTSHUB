// FeaturedProducts.jsx
import { useState, useEffect, useCallback, useMemo } from "react";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { useFilter } from "../context/FilterContext"; 
import {
  FaFilter,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaCheck
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import ProductCard from "./ProductCard"; 

// --- Sub-Component: Filter Section Accordion ---
const FilterSection = ({ title, isOpen, onToggle, children }) => {
  return (
    <div className="border-b border-gray-200 py-4">
      <button 
        className="flex items-center justify-between w-full text-left mb-2 group"
        onClick={onToggle}
      >
        <span className="font-bold text-gray-800 uppercase text-sm tracking-wide">{title}</span>
        {isOpen ? <FaChevronUp className="text-xs text-gray-500"/> : <FaChevronDown className="text-xs text-gray-500"/>}
      </button>
      
      <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="pt-2">
          {children}
        </div>
      </div>
    </div>
  );
};

const FeaturedProducts = () => {
  const { addToCart } = useCart(); // Get addToCart from Context
  const navigate = useNavigate();
  const { filters, updateFilter, clearFilters } = useFilter();

  // Local UI State
  const [activeFilters, setActiveFilters] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Filter Sections State
  const [openSections, setOpenSections] = useState({
    price: true,
    category: true,
    brand: true
  });

  const itemsPerPage = 12;

  // Derived Data for Filters
  const brands = useMemo(() => [...new Set(PRODUCTS.map(p => p.brand))].sort(), []);
  const categories = useMemo(() => ["All", ...new Set(PRODUCTS.map(p => p.category))].sort(), []);

  // Toggle Filter Section
  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // --- FIXED: ADD TO CART HANDLER ---
  const handleAddToCart = (product, variants) => {
    // 1. Extract color and size from the variants object passed by ProductCard
    // 2. Fallback to product defaults if variants are missing
    const color = variants?.color || product.colors?.[0] || '';
    const size = variants?.size || product.sizes?.[0] || '';
    
    // 3. Call context function with the EXACT arguments it expects:
    // addToCart(product, quantity, selectedColor, selectedSize)
    addToCart(product, 1, color, size);
    
    // Optional: Alert or Toast
    // alert(`${product.title} added to cart!`); 
  };

  // --- Main Filtering Logic ---
  const applyFilters = useCallback(() => {
    setIsLoading(true);

    setTimeout(() => {
      let filtered = PRODUCTS.filter((p) => {
        // 1. Category Filter
        const matchCategory = filters.category === "All" || p.category === filters.category;

        // 2. Subcategory / Keyword Filter
        let matchSubcategory = true;
        if (filters.subcategory) {
           const keyword = filters.subcategory.toLowerCase();
           matchSubcategory = p.title.toLowerCase().includes(keyword) || 
                              p.category.toLowerCase().includes(keyword) || 
                              p.brand.toLowerCase().includes(keyword);
        }

        // 3. Search Filter
        const matchSearch =
          !filters.search ||
          p.title.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.brand.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.category.toLowerCase().includes(filters.search.toLowerCase());

        // 4. Price Filter
        const min = parseInt(filters.minPrice) || 0;
        const max = parseInt(filters.maxPrice) || 9999999;
        const matchPrice = p.price >= min && p.price <= max;
        
        // 5. Brand Filter
        const matchBrand = !filters.brand || p.brand === filters.brand;

        return matchCategory && matchSubcategory && matchSearch && matchPrice && matchBrand;
      });

      // Sorting
      if (filters.sort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (filters.sort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
      } else if (filters.sort === "name") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
      } else if (filters.sort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
      }

      setFilteredProducts(filtered);
      setCurrentPage(1);
      setIsLoading(false);
    }, 300);
  }, [filters]);

  // Sync Active Filters Tags
  useEffect(() => {
    applyFilters();
    const newActiveFilters = [];
    if (filters.search) newActiveFilters.push(`Search: "${filters.search}"`);
    if (filters.category !== "All" && filters.category) newActiveFilters.push(`Category: ${filters.category}`);
    if (filters.brand) newActiveFilters.push(`Brand: ${filters.brand}`);
    if (filters.minPrice) newActiveFilters.push(`Min: ₹${filters.minPrice}`);
    if (filters.maxPrice) newActiveFilters.push(`Max: ₹${filters.maxPrice}`);
    setActiveFilters(newActiveFilters);
  }, [filters, applyFilters]);

  // Handlers
  const handleFilterChange = (key, value) => updateFilter(key, value);
  
  const removeFilter = (filterText) => {
    if (filterText.includes("Category:")) handleFilterChange("category", "All");
    else if (filterText.includes("Brand:")) handleFilterChange("brand", "");
    else if (filterText.includes("Min:")) handleFilterChange("minPrice", "");
    else if (filterText.includes("Max:")) handleFilterChange("maxPrice", "");
    else if (filterText.includes("Search:")) handleFilterChange("search", "");
  };

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-gray-50 min-h-screen font-sans pb-12">
      {/* --- Breadcrumbs / Top Header --- */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 h-12 flex items-center text-sm text-gray-500">
           <span>Home</span> <span className="mx-2">/</span> <span>Sports</span> <span className="mx-2">/</span> <span className="text-black font-semibold">All Products</span>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 flex gap-6 relative">
        
        {/* --- LEFT SIDEBAR (Desktop) --- */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 sticky top-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-gray-800">FILTERS</h2>
              {activeFilters.length > 0 && (
                <button onClick={() => clearFilters()} className="text-xs text-blue-600 hover:underline">Clear All</button>
              )}
            </div>

            {/* Price Filter */}
            <FilterSection title="Price" isOpen={openSections.price} onToggle={() => toggleSection('price')}>
               <div className="px-1">
                 <div className="h-1 bg-gray-200 rounded w-full mb-6 relative mt-2">
                   <div className="absolute left-0 right-0 top-0 bottom-0 bg-blue-600 rounded opacity-20"></div>
                 </div>
                 
                 <div className="flex items-center justify-between gap-2">
                   <div className="relative w-1/2">
                     <span className="absolute left-3 top-2 text-gray-400 text-xs">₹</span>
                     <input 
                       type="number" 
                       placeholder="Min" 
                       className="w-full pl-6 pr-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                       value={filters.minPrice || ''}
                       onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                     />
                   </div>
                   <span className="text-gray-400">-</span>
                   <div className="relative w-1/2">
                     <span className="absolute left-3 top-2 text-gray-400 text-xs">₹</span>
                     <input 
                       type="number" 
                       placeholder="Max" 
                       className="w-full pl-6 pr-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                       value={filters.maxPrice || ''}
                       onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                     />
                   </div>
                 </div>
               </div>
            </FilterSection>

            {/* Category Filter */}
            <FilterSection title="Category" isOpen={openSections.category} onToggle={() => toggleSection('category')}>
               <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                 {categories.map(cat => (
                   <label key={cat} className="flex items-center cursor-pointer group">
                     <div className={`w-5 h-5 border rounded flex items-center justify-center mr-3 transition-colors ${filters.category === cat ? 'bg-blue-600 border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                        {filters.category === cat && <FaCheck className="text-white text-xs" />}
                     </div>
                     <input 
                       type="radio" 
                       name="category"
                       className="hidden"
                       checked={filters.category === cat}
                       onChange={() => handleFilterChange("category", cat)}
                     />
                     <span className={`text-sm ${filters.category === cat ? 'font-semibold text-blue-700' : 'text-gray-600'}`}>{cat}</span>
                   </label>
                 ))}
               </div>
            </FilterSection>

            {/* Brand Filter */}
            <FilterSection title="Brand" isOpen={openSections.brand} onToggle={() => toggleSection('brand')}>
               <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
                 {brands.map(brand => (
                   <label key={brand} className="flex items-center cursor-pointer group">
                     <div className={`w-5 h-5 border rounded flex items-center justify-center mr-3 transition-colors ${filters.brand === brand ? 'bg-blue-600 border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                        {filters.brand === brand && <FaCheck className="text-white text-xs" />}
                     </div>
                     <input 
                       type="radio" 
                       name="brand"
                       className="hidden"
                       checked={filters.brand === brand}
                       onChange={() => handleFilterChange("brand", filters.brand === brand ? "" : brand)}
                     />
                     <span className={`text-sm ${filters.brand === brand ? 'font-semibold text-blue-700' : 'text-gray-600'}`}>{brand}</span>
                   </label>
                 ))}
               </div>
            </FilterSection>

          </div>
        </aside>

        {/* --- MAIN CONTENT GRID --- */}
        <main className="flex-1 w-full">
          
          {/* Top Bar: Results & Sort */}
          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
             <div className="flex items-center gap-2">
                <button 
                  className="lg:hidden flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded text-sm font-semibold"
                  onClick={() => setShowMobileFilters(true)}
                >
                  <FaFilter /> Filters
                </button>
                <span className="text-gray-600 font-medium">
                  Showing <strong>{currentProducts.length}</strong> of <strong>{filteredProducts.length}</strong> Products
                </span>
             </div>

             <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
                <div className="relative">
                   <select 
                      value={filters.sort || 'popular'}
                      onChange={(e) => handleFilterChange("sort", e.target.value)}
                      className="appearance-none bg-white border border-gray-300 text-gray-700 py-2 pl-4 pr-10 rounded text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
                   >
                      <option value="popular">Popularity</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Top Rated</option>
                   </select>
                   <FaChevronDown className="absolute right-3 top-3 text-gray-400 pointer-events-none text-xs" />
                </div>
             </div>
          </div>

          {/* Active Filters Tags */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {activeFilters.map((tag, idx) => (
                <div key={idx} className="bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2">
                  {tag}
                  <button onClick={() => removeFilter(tag)} className="hover:text-red-500"><FaTimes /></button>
                </div>
              ))}
            </div>
          )}

          {/* Product Grid */}
          {isLoading ? (
             <div className="h-96 flex items-center justify-center">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
             </div>
          ) : filteredProducts.length === 0 ? (
             <div className="bg-white rounded-lg p-12 text-center shadow-sm">
                <div className="text-gray-300 text-6xl mb-4 flex justify-center"><FaFilter /></div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">We couldn't find any matches for your filters.</p>
                <button onClick={clearFilters} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">Clear Filters</button>
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {currentProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="h-full cursor-pointer"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  {/* --- Connected handleAddToCart here --- */}
                  <ProductCard 
                    product={product} 
                    onAddToCart={handleAddToCart} 
                  />
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
               <button 
                 disabled={currentPage === 1}
                 onClick={() => setCurrentPage(p => p - 1)}
                 className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 text-sm"
               >
                 Previous
               </button>
               {[...Array(totalPages)].map((_, i) => (
                 <button
                   key={i}
                   onClick={() => setCurrentPage(i + 1)}
                   className={`w-10 h-10 rounded border text-sm font-medium transition-colors ${currentPage === i + 1 ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                 >
                   {i + 1}
                 </button>
               ))}
               <button 
                 disabled={currentPage === totalPages}
                 onClick={() => setCurrentPage(p => p + 1)}
                 className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 text-sm"
               >
                 Next
               </button>
            </div>
          )}
        </main>
      </div>

      {/* --- MOBILE FILTERS DRAWER (Overlay) --- */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
           {/* Backdrop */}
           <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)}></div>
           
           {/* Drawer */}
           <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col animate-slideInRight">
              <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                 <h2 className="font-bold text-lg">Filters</h2>
                 <button onClick={() => setShowMobileFilters(false)} className="p-2 bg-white rounded-full shadow-sm"><FaTimes /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                 <div>
                    <h3 className="font-bold mb-2 text-sm uppercase text-gray-500">Price Range</h3>
                    <div className="flex gap-2">
                       <input 
                         type="number" 
                         placeholder="Min" 
                         className="w-1/2 p-2 border rounded"
                         value={filters.minPrice || ''}
                         onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                       />
                       <input 
                         type="number" 
                         placeholder="Max" 
                         className="w-1/2 p-2 border rounded"
                         value={filters.maxPrice || ''}
                         onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                       />
                    </div>
                 </div>

                 <div>
                    <h3 className="font-bold mb-2 text-sm uppercase text-gray-500">Categories</h3>
                    {categories.map(cat => (
                       <label key={cat} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                          <input type="radio" name="mobile-cat" checked={filters.category === cat} onChange={() => handleFilterChange("category", cat)} className="accent-blue-600 w-5 h-5"/>
                          <span>{cat}</span>
                       </label>
                    ))}
                 </div>

                 <div>
                    <h3 className="font-bold mb-2 text-sm uppercase text-gray-500">Brands</h3>
                    {brands.map(brand => (
                       <label key={brand} className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-0">
                          <input type="radio" name="mobile-brand" checked={filters.brand === brand} onChange={() => handleFilterChange("brand", filters.brand === brand ? "" : brand)} className="accent-blue-600 w-5 h-5"/>
                          <span>{brand}</span>
                       </label>
                    ))}
                 </div>
              </div>

              <div className="p-4 border-t bg-gray-50">
                 <button 
                   onClick={() => { clearFilters(); setShowMobileFilters(false); }}
                   className="w-full border border-gray-300 py-3 rounded mb-2 font-medium bg-white"
                 >
                   Clear All
                 </button>
                 <button 
                   onClick={() => setShowMobileFilters(false)}
                   className="w-full bg-blue-600 text-white py-3 rounded font-bold"
                 >
                   Show Products
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default FeaturedProducts;