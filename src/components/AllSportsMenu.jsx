// components/AllSportsMenu.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useFilter } from "../context/FilterContext";
import {
  FaBars,
  FaTimes,
  FaStar,
  FaFire,
  FaTag,
  FaShoppingBag,
  FaRuler,
  FaToolbox,
  FaGraduationCap,
} from "react-icons/fa";

const AllSportsMenu = () => {
  const [isAllSportsOpen, setIsAllSportsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Sports");
  const allSportsRef = useRef(null);

  const navigate = useNavigate();
  const { updateFilter } = useFilter();

  // ✅ Your existing categories structure (UNCHANGED)
  const sportsCategories = {
    "All Sports": {
      sections: [
        {
          categories: [
            {
              title: "Outdoor Sports",
              items: [
                "Hiking & Trekking",
                "Camping",
                "Wildlife Watching",
                "Skiing & Snowboarding",
                "Rock Climbing & Mountaineering",
                "Fishing",
                "Horse Riding",
              ],
            },
            {
              title: "Running & Walking",
              items: ["Running", "Walking"],
            },
          ],
        },
        {
          categories: [
            {
              title: "Fitness Sports & Yoga",
              items: [
                "Fitness & Gym",
                "Yoga",
                "Kids Sports & Gymnastics",
                "Boxing & Martial Arts",
                "Installation & Service",
              ],
            },
            {
              title: "Cycling",
              items: ["Cycling", "Cycle Servicing"],
            },
          ],
        },
      ],
    },

    Shoes: {
      sections: [
        {
          title: "Men's Shoes",
          categories: [
            { title: "Running Shoes", items: ["Trail Running", "Road Running"] },
            { title: "Sports Shoes", items: ["Football", "Basketball", "Tennis"] },
            { title: "Outdoor Shoes", items: ["Hiking", "Trekking", "Camping"] },
          ],
        },
        {
          title: "Women's Shoes",
          categories: [
            { title: "Fitness Shoes", items: ["Training", "Crossfit", "Gym"] },
            { title: "Yoga & Pilates", items: ["Yoga Shoes", "Studio Shoes"] },
          ],
        },
      ],
    },

    Garments: {
      sections: [
        {
          title: "Activewear",
          categories: [
            {
              title: "Men's Activewear",
              items: ["T-Shirts", "Shorts", "Jackets", "Compression Wear"],
            },
            {
              title: "Women's Activewear",
              items: ["Leggings", "Sports Bras", "Tops", "Shorts"],
            },
            {
              title: "Performance Wear",
              items: ["Moisture Wicking", "Thermal Wear", "UV Protection"],
            },
          ],
        },
        {
          title: "Team Sports Apparel",
          categories: [
            {
              title: "Team Jerseys",
              items: ["Football", "Basketball", "Cricket"],
            },
            {
              title: "Training Gear",
              items: ["Training Kits", "Warm-up Suits", "Rain Gear"],
            },
          ],
        },
      ],
    },

    Yoga: {
      sections: [
        {
          title: "Yoga Essentials",
          categories: [
            {
              title: "Mats & Props",
              items: ["Yoga Mats", "Blocks", "Straps", "Bolsters"],
            },
            {
              title: "Yoga Wear",
              items: ["Leggings", "Tops", "Shorts", "Bras"],
            },
            {
              title: "Accessories",
              items: ["Towels", "Bags", "Water Bottles"],
            },
          ],
        },
      ],
    },

    Fitness: {
      sections: [
        {
          title: "Fitness Equipment",
          categories: [
            {
              title: "Strength Training",
              items: ["Dumbbells", "Barbells", "Kettlebells"],
            },
            {
              title: "Cardio Equipment",
              items: ["Treadmills", "Bikes", "Ellipticals"],
            },
            {
              title: "Accessories",
              items: ["Gloves", "Belts", "Bands"],
            },
          ],
        },
      ],
    },

    Trophy: {
      sections: [
        {
          title: "Trophies & Awards",
          categories: [
            { title: "Sports Trophies", items: ["Cups", "Medals", "Plaques"] },
            { title: "Custom Awards", items: ["Engraving", "Custom Designs"] },
          ],
        },
      ],
    },

    Sports: {
      sections: [
        {
          title: "Team Sports",
          categories: [
            { title: "Cricket", items: ["Bats", "Balls", "Protective Gear"] },
            { title: "Football", items: ["Balls", "Goals", "Training Cones"] },
          ],
        },
      ],
    },

    "Partner Brands": {
      sections: [
        {
          title: "Featured Brands",
          categories: [
            { title: "Premium Brands", items: ["Nike", "Adidas", "Puma"] },
            { title: "Sports Specialists", items: ["Wilson", "Yonex", "Slazenger"] },
          ],
        },
      ],
    },
  };

  // ✅ Smart mapping of AllSports menu item -> FeaturedProducts filter keys
  const mapItemToFilters = (item) => {
    const label = item.trim().toLowerCase();

    // ✅ main sports categories
    if (label === "cricket") return { category: "Cricket" };
    if (label === "football") return { category: "Football" };
    if (label === "badminton") return { category: "Badminton" };
    if (label === "basketball") return { category: "Basketball" };
    if (label === "boxing & martial arts" || label === "boxing") return { category: "Boxing" };
    if (label === "cycling") return { category: "Cycling" };
    if (label === "running") return { category: "Running" };
    if (label === "yoga") return { category: "Yoga" };
    if (label === "fitness & gym" || label === "fitness") return { category: "Fitness" };

    // ✅ subcategories (these match your FeaturedProducts subcategoryMap keys)
    if (label === "bats") return { subcategory: "Bats" };
    if (label === "balls") return { subcategory: "Balls" };
    if (label === "pads") return { subcategory: "Pads" };
    if (label === "gloves") return { subcategory: "Gloves" };
    if (label === "shoes") return { subcategory: "Shoes" };
    if (label === "rackets") return { subcategory: "Rackets" };
    if (label === "shuttles") return { subcategory: "Shuttles" };
    if (label === "nets") return { subcategory: "Nets" };
    if (label === "bags") return { subcategory: "Bags" };
    if (label === "jerseys") return { subcategory: "Jerseys" };
    if (label === "dumbbells") return { subcategory: "Dumbbells" };
    if (label === "yoga mats") return { subcategory: "Yoga Mats" };
    if (label === "accessories") return { subcategory: "Accessories" };

    // default: treat as search
    return { search: item };
  };

  const scrollToProducts = () => {
    const productsSection = document.getElementById("featured-products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // ✅ This replaces your old console.log navigation
  const handleItemClick = (itemText) => {
    const mapped = mapItemToFilters(itemText);

    // Go home first (because FeaturedProducts is on home page)
    navigate("/");

    // Apply filter after route mount
    setTimeout(() => {
      // reset some filters
      updateFilter("search", "");
      updateFilter("subcategory", "");
      updateFilter("category", "All");

      // apply mapped filters
      if (mapped.category) updateFilter("category", mapped.category);
      if (mapped.subcategory) updateFilter("subcategory", mapped.subcategory);
      if (mapped.search) updateFilter("search", mapped.search);

      scrollToProducts();
    }, 100);

    setIsAllSportsOpen(false);
  };

  // ✅ Quick link navigation (normal pages)
  const handleQuickLink = (path) => {
    navigate(path);
    setIsAllSportsOpen(false);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  return (
    <div className="all-sports-menu" ref={allSportsRef}>
      <button
        className="all-sports-btn"
        onClick={() => setIsAllSportsOpen(!isAllSportsOpen)}
      >
        <span className="hamburger-icon">
          <FaBars />
        </span>
        <span className="all-sports-text">All Sports</span>
      </button>

      {isAllSportsOpen && (
        <div className="all-sports-dropdown">
          {/* Top Navigation Categories */}
          <div className="top-categories-nav">
            {Object.keys(sportsCategories).map((category) => (
              <button
                key={category}
                className={`category-nav-btn ${activeCategory === category ? "active" : ""}`}
                onClick={() => handleCategoryClick(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="sports-content-area">
            {/* Left Side - Main Categories */}
            <div className="sports-left-panel">
              {sportsCategories[activeCategory]?.sections.map((section, index) => (
                <div key={index} className="sports-section">
                  {section.title && <h3 className="section-title">{section.title}</h3>}

                  <div className="section-categories">
                    {section.categories.map((cat, catIndex) => (
                      <div key={catIndex} className="category-group">
                        <h4 className="category-title">{cat.title}</h4>

                        <ul className="category-list">
                          {cat.items.map((item, itemIndex) => (
                            <li key={itemIndex}>
                              <button
                                type="button"
                                onClick={() => handleItemClick(item)}
                                className="category-item"
                              >
                                {item}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side */}
            <div className="sports-right-panel">
              <div className="featured-section">
                <h3>Featured Collections</h3>

                <div className="featured-items">
                  <div className="featured-card" onClick={() => handleQuickLink("/featured/new-arrivals")}>
                    <div className="featured-icon">
                      <FaStar />
                    </div>
                    <span>New Arrivals</span>
                  </div>

                  <div className="featured-card" onClick={() => handleQuickLink("/featured/best-sellers")}>
                    <div className="featured-icon">
                      <FaFire />
                    </div>
                    <span>Best Sellers</span>
                  </div>

                  <div className="featured-card" onClick={() => handleQuickLink("/featured/clearance")}>
                    <div className="featured-icon">
                      <FaTag />
                    </div>
                    <span>Clearance Sale</span>
                  </div>
                </div>
              </div>

              <div className="quick-links-section">
                <h3>Quick Links</h3>
                <ul className="quick-links">
                  <li>
                    <button type="button" onClick={() => handleQuickLink("/sports-guide")}>
                      <FaShoppingBag /> Sports Buying Guide
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => handleQuickLink("/size-chart")}>
                      <FaRuler /> Size Chart
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => handleQuickLink("/rental")}>
                      <FaToolbox /> Equipment Rental
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => handleQuickLink("/training")}>
                      <FaGraduationCap /> Training & Coaching
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <button className="close-menu-btn" onClick={() => setIsAllSportsOpen(false)}>
            <FaTimes />
          </button>
        </div>
      )}

      <style jsx>{`
        .all-sports-menu {
          position: relative;
        }

        .all-sports-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          padding: 8px 12px;
          cursor: pointer;
          border-radius: 4px;
          transition: background-color 0.2s;
        }

        .all-sports-btn:hover {
          background-color: #f1f3f6;
        }

        .hamburger-icon {
          font-size: 18px;
          color: #111111;
          display: flex;
          align-items: center;
        }

        .all-sports-text {
          font-weight: 700;
          font-size: 15px;
          color: #111111;
        }

        .all-sports-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          width: 1200px;
          background: white;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
          border-radius: 8px;
          padding: 24px;
          z-index: 1100;
          max-height: 80vh;
          overflow-y: auto;
          margin-top: 8px;
        }

        .top-categories-nav {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid #eee;
          overflow-x: auto;
          white-space: nowrap;
        }

        .category-nav-btn {
          padding: 8px 16px;
          background: none;
          border: none;
          cursor: pointer;
          font-weight: 600;
          font-size: 16px;
          color: #666;
          border-radius: 4px;
          transition: all 0.2s;
          flex-shrink: 0;
        }

        .category-nav-btn:hover {
          background: #f1f3f6;
          color: #111;
        }

        .category-nav-btn.active {
          background: #2874f0;
          color: white;
        }

        .sports-content-area {
          display: grid;
          grid-template-columns: 3fr 1fr;
          gap: 32px;
        }

        .sports-left-panel {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }

        .sports-section {
          margin-bottom: 24px;
        }

        .section-title {
          font-size: 18px;
          font-weight: 700;
          color: #111111;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 2px solid #2874f0;
        }

        .section-categories {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .category-group {
          margin-bottom: 16px;
        }

        .category-title {
          font-size: 16px;
          font-weight: 600;
          color: #111111;
          margin-bottom: 8px;
        }

        .category-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .category-list li {
          margin-bottom: 6px;
        }

        .category-item {
          width: 100%;
          text-align: left;
          text-decoration: none;
          color: #666;
          font-size: 14px;
          padding: 6px 8px;
          display: block;
          cursor: pointer;
          transition: all 0.2s;
          border-radius: 4px;
          background: transparent;
          border: none;
        }

        .category-item:hover {
          color: #2874f0;
          background: #f8f9fa;
          padding-left: 12px;
        }

        .sports-right-panel {
          padding-left: 32px;
          border-left: 1px solid #eee;
        }

        .featured-section {
          margin-bottom: 32px;
        }

        .featured-section h3 {
          font-size: 16px;
          font-weight: 700;
          color: #111111;
          margin-bottom: 16px;
        }

        .featured-items {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .featured-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: #f8f9fa;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .featured-card:hover {
          background: #e9ecef;
          transform: translateY(-2px);
        }

        .featured-icon {
          font-size: 18px;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 6px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          color: #2874f0;
        }

        .featured-card span {
          font-size: 14px;
          font-weight: 600;
          color: #111111;
        }

        .quick-links-section h3 {
          font-size: 16px;
          font-weight: 700;
          color: #111111;
          margin-bottom: 16px;
        }

        .quick-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .quick-links li {
          margin-bottom: 8px;
        }

        .quick-links button {
          width: 100%;
          text-align: left;
          text-decoration: none;
          color: #666;
          font-size: 14px;
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
          background: transparent;
          border: none;
        }

        .quick-links button:hover {
          background: #f1f3f6;
          color: #2874f0;
        }

        .quick-links button svg {
          font-size: 16px;
        }

        .close-menu-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          color: #666;
          padding: 4px;
          line-height: 1;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
        }

        .close-menu-btn:hover {
          background: #f1f3f6;
          color: #111;
        }

        @media (max-width: 1200px) {
          .all-sports-dropdown {
            width: 95vw;
            left: -20px;
            right: -20px;
          }
        }

        @media (max-width: 900px) {
          .sports-content-area {
            grid-template-columns: 1fr;
          }

          .sports-right-panel {
            padding-left: 0;
            border-left: none;
            border-top: 1px solid #eee;
            padding-top: 24px;
          }

          .top-categories-nav {
            flex-wrap: wrap;
          }
        }

        @media (max-width: 768px) {
          .sports-left-panel {
            grid-template-columns: 1fr;
          }

          .all-sports-btn .all-sports-text {
            display: none;
          }

          .top-categories-nav {
            gap: 8px;
          }

          .category-nav-btn {
            font-size: 14px;
            padding: 6px 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default AllSportsMenu;
