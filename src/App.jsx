// App.jsx - Updated
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";
import { FilterProvider } from './context/FilterContext';
import Header from "./components/Header";
import Categories from "./components/Categories"; 
import Brands from "./components/Brands";
import FeaturedProducts from "./components/FeaturedProducts";
import AfterSalesPage from "./pages/AfterSalesPage";
import Footer from "./components/Footer";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import HelpCenter from "./pages/HelpCenter";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import MyOrders from "./pages/MyOrders";
import Wishlist from "./pages/Wishlist";
import Home from "./pages/Home";
import "./App.css";
import FitnessEquipmentWarranty from "./pages/FitnessEquipmentWarranty";

function App() {
 
  return (
    <FilterProvider>
      <CartProvider>
        <WishlistProvider>
          <AuthProvider>
            <Router>
              <div className="app">
        
                <Header cartCount={0} />

                <Routes>
                 
                  <Route
                    path="/"
                    element={
                      <>
                        <Categories />
                        <div className="container">
                          <Home />
                        </div>
                      </>
                    }
                  />
               
                  <Route
                    path="/shop"
                    element={
                      <>
                        {/* <Categories />  */}
                        <div className="container">
                          <FeaturedProducts />
                        </div>
                      </>
                    }
                  />

           
                  <Route path="/after-sales" element={<AfterSalesPage />} />

                  <Route path="/fitness-warranty" element={<FitnessEquipmentWarranty />} />
           
                  <Route path="/login" element={<Login />} />

                  <Route path="/signup" element={<Signup />} />

                  <Route path="/profile" element={<Profile />} />

                  <Route path="/orders" element={<MyOrders />} />

                  <Route path="/wishlist" element={<Wishlist />} />

                  <Route path="/product/:id" element={<ProductDetails />} />

                  <Route path="/cart" element={<Cart />} />

                  <Route path="/checkout" element={<Checkout />} />

                  <Route path="/about" element={<AboutUs />} />

                  <Route path="/contact" element={<ContactUs />} />

                  <Route path="/help" element={<HelpCenter />} />

                  <Route path="/privacy" element={<PrivacyPolicy />} />

                  <Route path="/terms" element={<TermsOfService />} />

                  <Route
                    path="/category/:categoryName"
                    element={
                      <>
                        {/* <Categories />  */}
                        <div className="container">
                          <FeaturedProducts />
                        </div>
                      </>
                    }
                  />

                  {/* 404 Page */}
                  <Route
                    path="*"
                    element={
                      <div className="container">
                        <div className="page-not-found">
                          <div className="not-found-content">
                            <h1>404</h1>
                            <h2>Page Not Found</h2>
                            <p>
                              The page you're looking for doesn't exist or has been moved.
                            </p>
                            <div className="action-buttons">
                              <a href="/" className="btn btn-primary">
                                Go Home
                              </a>
                              <a href="/shop" className="btn btn-secondary">
                                Browse Products
                              </a>
                              <a href="/contact" className="btn btn-outline">
                                Contact Support
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    }
                  />
                </Routes>

                <Footer/>
              </div>
            </Router>
          </AuthProvider>
        </WishlistProvider>
      </CartProvider>
    </FilterProvider>
  );
}

export default App;