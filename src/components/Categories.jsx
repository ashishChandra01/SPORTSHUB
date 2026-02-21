import React, { useState } from "react";
import { FaChevronRight } from "react-icons/fa";
import { useFilter } from "../context/FilterContext";

const Categories = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const { updateFilter } = useFilter();

  const categories = [
    {
      name: "Cricket",
      img: "https://media.istockphoto.com/id/1402084914/photo/cricket-ball-on-top-of-cricket-bat-on-green-grass-of-cricket-ground-background.jpg?s=612x612&w=0&k=20&c=PSz4n0BZ8sJL9uN9K3zF3Ay7PBakRMf9uL5tkz7QJ_k=",
      subcategories: ["Bats", "Balls", "Kits", "Pads", "Gloves", "Accessories"],
    },
    {
      name: "Football",
      img: "https://images.pexels.com/photos/47730/the-ball-stadion-football-the-pitch-47730.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: [
        "Balls",
        "Shoes",
        "Jerseys",
        "Gloves",
        "Shin Guards",
        "Goalkeeper Gear",
      ],
    },
    {
      name: "Badminton",
      img: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Rackets", "Shuttles", "Nets", "Shoes", "Grips", "Bags"],
    },
    {
      name: "Basketball",
      img: "https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Balls", "Hoops", "Jerseys", "Shoes", "Arm Sleeves", "Bags"],
    },
    {
      name: "Fitness",
      img: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: [
        "Dumbbells",
        "Resistance Bands",
        "Kettlebells",
        "Skipping Ropes",
        "Gym Mats",
        "Gloves",
      ],
    },
    {
      name: "Gym",
      img: "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Machines", "Plates", "Bars", "Benches", "Belts", "Gloves"],
    },
    {
      name: "Boxing",
      img: "https://images.pexels.com/photos/4761663/pexels-photo-4761663.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Gloves", "Punching Bags", "Pads", "Headgear", "Wraps", "Shoes"],
    },
    {
      name: "Tennis",
      img: "https://images.pexels.com/photos/209841/pexels-photo-209841.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Rackets", "Balls", "Strings", "Shoes", "Grips", "Bags"],
    },
    {
      name: "Cycling",
      img: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Bicycles", "Helmets", "Jerseys", "Shoes", "Lights", "Accessories"],
    },
    {
      name: "Running",
      img: "https://images.pexels.com/photos/2526878/pexels-photo-2526878.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Running Shoes", "Shorts", "T-Shirts", "Watches", "Socks", "Belts"],
    },
    {
      name: "Yoga",
      img: "https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=600",
      subcategories: ["Mats", "Blocks", "Straps", "Bolsters", "Clothing", "Accessories"],
    },
  ];

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  // ✅ Scroll to FeaturedProducts
  const scrollToProducts = () => {
    const productsSection = document.getElementById("featured-products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ✅ Click category (Cricket / Football / etc)
  const handleCategoryClick = (categoryName) => {
    updateFilter("category", categoryName);
    updateFilter("subcategory", "");
    scrollToProducts();
  };

  // ✅ Click subcategory (Bats / Balls / etc)
  const handleSubCategoryClick = (categoryName, subName) => {
    updateFilter("category", categoryName);
    updateFilter("subcategory", subName);
    scrollToProducts();
  };

  return (
    <div className="w-full bg-white px-4 py-3 md:px-6 md:py-5">
      <div className="max-w-6xl mx-auto">
        {/* MOBILE */}
        <div className="md:hidden relative pt-14 overflow-visible">
          <div className="flex overflow-x-auto gap-3 pb-1 scrollbar-hide -mx-4 px-4">
            {categories.map((category, index) => (
              <div key={index} className="flex-shrink-0 w-28">
                <div
                  className="flex flex-col items-center"
                  onClick={() => toggleDropdown(index)}
                >
                  <div className="w-20 h-20 rounded-lg border border-gray-200 overflow-hidden bg-gray-100 shadow-sm">
                    <img
                      src={category.img}
                      alt={category.name}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        category.name === "Cricket" ? "object-top" : "object-center"
                      }`}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-center text-gray-800">
                    {category.name}
                  </p>
                </div>

                {activeDropdown === index && (
                  <div className="mt-2 bg-white rounded-xl shadow-lg border border-gray-200 p-3">
                    <p className="text-xs font-semibold text-gray-900 mb-2">
                      {category.name}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {category.subcategories.map((sub, idx) => (
                        <button
                          key={idx}
                          onClick={() =>
                            handleSubCategoryClick(category.name, sub)
                          }
                          className="text-[11px] px-2 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-700"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handleCategoryClick(category.name)}
                      className="mt-3 w-full py-2 bg-blue-600 text-[11px] text-white font-semibold rounded-lg flex items-center justify-center gap-1"
                    >
                      View all {category.name}
                      <FaChevronRight className="text-[9px]" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* DESKTOP */}
        <div className="hidden md:block">
          <div className="flex justify-center gap-6 lg:gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="group relative flex flex-col items-center cursor-pointer"
              >
                {/* ✅ Clicking category image/title should filter */}
                <div
                  onClick={() => handleCategoryClick(category.name)}
                  className="w-20 h-20 rounded-lg border border-gray-200 overflow-hidden bg-gray-100 shadow-sm group-hover:border-blue-500"
                >
                  <img
                    src={category.img}
                    alt={category.name}
                    loading="lazy"
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                      category.name === "Cricket" ? "object-top" : "object-center"
                    }`}
                  />
                </div>

                <p
                  onClick={() => handleCategoryClick(category.name)}
                  className="mt-1 text-[12px] text-center text-gray-800 group-hover:text-blue-600"
                >
                  {category.name}
                </p>

                {/* ✅ Hover dropdown */}
                <div className="absolute left-1/2 -translate-x-1/2 top-[90%] mt-3 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-100">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        <img
                          src={category.img}
                          alt={category.name}
                          loading="lazy"
                          className={`w-full h-full object-cover ${
                            category.name === "Cricket" ? "object-top" : "object-center"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {category.name}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          Explore top-quality {category.name.toLowerCase()}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {category.subcategories.map((sub, idx) => (
                        <button
                          key={idx}
                          onClick={() =>
                            handleSubCategoryClick(category.name, sub)
                          }
                          className="px-3 py-2 bg-gray-50 hover:bg-blue-50 rounded-lg text-[11px] text-gray-800 hover:text-blue-700 transition-colors duration-150 text-left"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handleCategoryClick(category.name)}
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-[11px] text-white font-semibold rounded-lg flex items-center justify-center gap-1"
                    >
                      View all {category.name} products
                      <FaChevronRight className="text-[10px]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
