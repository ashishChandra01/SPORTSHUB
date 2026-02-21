// Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaEnvelope, FaLock, FaGoogle, FaFacebook, FaEye, FaEyeSlash,
  FaArrowLeft, FaCheckCircle, FaShieldAlt, FaUserLock, FaBolt,
} from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate network delay
    setTimeout(() => {
      try {
        // 1. Get "Database" of users
        const existingUsers = JSON.parse(localStorage.getItem("sportshub_users")) || [];

        // 2. Find user
        const user = existingUsers.find(
          (u) => u.email === formData.email && u.password === formData.password
        );

        if (user) {
          // 3. Success: Log them in
          login(user);
          navigate("/", { replace: true });
        } else {
          // 4. Failure: Invalid credentials
          setError("Invalid email or password. Please try again.");
        }
      } catch (err) {
        setError("Login failed. Please clear your cache and try again.");
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  // Mock Social Login (Creates a fake session)
  const handleSocialLogin = (provider) => {
    setLoading(true);
    setTimeout(() => {
      const socialUser = {
        id: Date.now(),
        name: `${provider} User`,
        email: `${provider.toLowerCase()}@example.com`,
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&crop=face",
        orders: 0,
        wishlist: 0,
      };
      login(socialUser);
      navigate("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-14 bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-600">
      <div className="w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left Side Info Panel */}
          <div className="hidden lg:block relative p-8 lg:p-12 text-white">
            <div className="absolute inset-0 bg-black/40 z-0" />
            <div className="absolute inset-0 z-0 opacity-20">
               <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400" alt="bg" className="w-full h-full object-cover"/>
            </div>
            
            <div className="relative z-10">
              <Link to="/" className="inline-flex items-center gap-2 text-white/90 hover:text-white font-semibold">
                <FaArrowLeft /> Back to Home
              </Link>
              <h1 className="mt-8 text-4xl font-extrabold">Welcome Back to <span className="text-yellow-300">Sports Hub</span></h1>
              <p className="mt-4 text-white/80">Sign in to access your personalized dashboard, track orders, and view your wishlist.</p>
              
              <div className="mt-10 space-y-4">
                 <div className="flex items-center gap-4 bg-white/10 p-3 rounded-xl"><FaShieldAlt className="text-2xl"/> <div><p className="font-bold">Secure Login</p><p className="text-xs text-white/70">Encrypted and safe.</p></div></div>
                 <div className="flex items-center gap-4 bg-white/10 p-3 rounded-xl"><FaBolt className="text-2xl"/> <div><p className="font-bold">Fast Checkout</p><p className="text-xs text-white/70">Pre-filled details.</p></div></div>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="p-6 sm:p-8 lg:p-12 bg-white h-full flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <div className="lg:hidden mb-6"><Link to="/" className="text-slate-500 flex items-center gap-2"><FaArrowLeft/> Home</Link></div>
              
              <h2 className="text-3xl font-extrabold text-slate-800 text-center mb-2">Sign In</h2>
              <p className="text-slate-500 text-center mb-8">Enter your details to continue</p>

              {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 text-center font-medium">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1">Email Address</label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-3 top-3.5 text-slate-400"/>
                    <input 
                      type="email" name="email" required placeholder="Enter your email"
                      value={formData.email} onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-1">Password</label>
                  <div className="relative">
                    <FaLock className="absolute left-3 top-3.5 text-slate-400"/>
                    <input 
                      type={showPassword ? "text" : "password"} name="password" required placeholder="Enter password"
                      value={formData.password} onChange={handleInputChange}
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600">
                      {showPassword ? <FaEyeSlash/> : <FaEye/>}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Link to="/forgot-password" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">Forgot Password?</Link>
                </div>

                <button 
                  type="submit" disabled={loading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl hover:opacity-95 transition disabled:opacity-70"
                >
                  {loading ? "Signing In..." : "Sign In"}
                </button>
              </form>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                <div className="relative flex justify-center"><span className="bg-white px-4 text-xs text-slate-400 font-bold tracking-wider">OR CONTINUE WITH</span></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => handleSocialLogin("Google")} className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition font-semibold text-slate-600">
                  <FaGoogle className="text-red-500"/> Google
                </button>
                <button type="button" onClick={() => handleSocialLogin("Facebook")} className="flex items-center justify-center gap-2 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition font-semibold text-slate-600">
                  <FaFacebook className="text-blue-600"/> Facebook
                </button>
              </div>

              <p className="mt-8 text-center text-slate-600">
                Don't have an account? <Link to="/signup" className="text-indigo-600 font-bold hover:underline">Sign up now</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;