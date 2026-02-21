// Signup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FaUser, FaEnvelope, FaPhone, FaLock, FaEye, FaEyeSlash,
  FaArrowLeft, FaGoogle, FaFacebook
} from "react-icons/fa";

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    password: "", confirmPassword: "", acceptTerms: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.email.match(/\S+@\S+\.\S+/)) newErrors.email = "Invalid email address";
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 chars";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (!formData.acceptTerms) newErrors.acceptTerms = "You must accept the terms";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    setTimeout(() => {
      try {
        // 1. Get existing database
        const existingUsers = JSON.parse(localStorage.getItem("sportshub_users")) || [];

        // 2. Check if email exists
        if (existingUsers.some(u => u.email === formData.email)) {
          setErrors({ email: "This email is already registered." });
          setLoading(false);
          return;
        }

        // 3. Create new user object
        const newUser = {
          id: Date.now(),
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          password: formData.password, // Storing password for mock login
          avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop&crop=face",
          orders: 0,
          wishlist: 0
        };

        // 4. Save to "Database"
        existingUsers.push(newUser);
        localStorage.setItem("sportshub_users", JSON.stringify(existingUsers));

        // 5. Create Session (Auto Login)
        signup(newUser);
        navigate("/", { replace: true });

      } catch (err) {
        console.error(err);
        setErrors({ form: "Signup failed. Try again." });
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-blue-600 px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Brand/Welcome */}
        <div className="hidden md:flex md:w-5/12 bg-slate-900 text-white p-10 flex-col justify-between relative overflow-hidden">
           <div className="absolute inset-0 opacity-40"><img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800" className="w-full h-full object-cover" alt="sports"/></div>
           <div className="relative z-10">
             <Link to="/" className="text-white/80 hover:text-white flex items-center gap-2 mb-8 font-semibold"><FaArrowLeft/> Back to Home</Link>
             <h2 className="text-4xl font-extrabold mb-4">Join the <br/><span className="text-blue-400">Action.</span></h2>
             <p className="text-slate-300">Create an account to unlock exclusive member deals, track your orders, and speed up checkout.</p>
           </div>
           <div className="relative z-10 text-xs text-slate-500">© 2024 SportsHub. All rights reserved.</div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12">
           <div className="md:hidden mb-6"><Link to="/" className="text-slate-500 flex items-center gap-2"><FaArrowLeft/> Back</Link></div>
           
           <h2 className="text-2xl font-bold text-slate-800 mb-6">Create Account</h2>
           
           <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">First Name</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.firstName ? 'border-red-500 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 outline-none transition`} placeholder="John" />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                 </div>
                 <div>
                    <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Last Name</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Doe" />
                 </div>
              </div>

              <div>
                 <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Email</label>
                 <input type="email" name="email" value={formData.email} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.email ? 'border-red-500 bg-red-50' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 outline-none transition`} placeholder="john@example.com" />
                 {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Password</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.password ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 outline-none transition`} placeholder="******" />
                    {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                 </div>
                 <div>
                    <label className="text-xs font-bold text-slate-600 uppercase mb-1 block">Confirm</label>
                    <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className={`w-full p-3 rounded-lg border ${errors.confirmPassword ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-blue-500 outline-none transition`} placeholder="******" />
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
                 </div>
              </div>

              <div className="flex items-center gap-2 mt-2">
                 <input type="checkbox" name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange} className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"/>
                 <label className="text-sm text-slate-600">I agree to the <span className="text-blue-600 cursor-pointer">Terms & Conditions</span></label>
              </div>
              {errors.acceptTerms && <p className="text-red-500 text-xs">{errors.acceptTerms}</p>}

              <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 mt-4">
                 {loading ? "Creating Account..." : "Sign Up"}
              </button>
           </form>

           <p className="text-center text-sm text-slate-600 mt-6">
              Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline">Log in</Link>
           </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;