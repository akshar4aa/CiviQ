import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Mail, Lock, User, Sparkles, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const Login = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Tabs: 'login' or 'register'
  const [activeTab, setActiveTab] = useState("login");

  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "register") {
      setActiveTab("register");
    } else {
      setActiveTab("login");
    }
  }, [searchParams]);

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("citizen"); // 'citizen' or 'officer'
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email address";
    
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";

    if (activeTab === "register" && !name) {
      newErrors.name = "Full name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please resolve the validation errors");
      return;
    }

    // Set mock user profile details
    let userProfile = {};
    if (role === "officer") {
      userProfile = {
        name: activeTab === "register" ? name : "Inspector Evelyn Carter",
        email: email,
        role: "officer",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80",
        department: "Road Maintenance & Public Works"
      };
    } else {
      userProfile = {
        name: activeTab === "register" ? name : "Sarah Jenkins",
        email: email,
        role: "citizen",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
      };
    }

    localStorage.setItem("civiq-user", JSON.stringify(userProfile));
    
    toast.success(`Welcome to CiviQ, ${userProfile.name}!`);
    
    // Redirect to dashboard
    setTimeout(() => {
      navigate("/dashboard");
    }, 800);
  };

  // Quick fill helper to make testing easy and fun for the user!
  const fillMockCredentials = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === "officer") {
      setEmail("evelyn.carter@sfgov.org");
      setName("Inspector Evelyn Carter");
    } else {
      setEmail("sarah.j@gmail.com");
      setName("Sarah Jenkins");
    }
    setPassword("civiqpassword123");
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-base transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center py-20 px-6 relative overflow-hidden">
        
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 -z-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />

        <div className="max-w-md w-full">
          {/* Card Wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="bg-surface border border-border p-8 rounded-[28px] shadow-premium flex flex-col gap-6"
          >
            {/* Header info */}
            <div className="text-center flex flex-col items-center">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center shadow-soft mb-4">
                <Shield className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-text-primary tracking-tight">
                {activeTab === "login" ? "Welcome back" : "Create your account"}
              </h2>
              <p className="text-sm text-text-secondary mt-1.5 font-medium">
                {activeTab === "login" 
                  ? "Access CiviQ's AI-Powered management suite" 
                  : "Start reporting and tracking issues in your neighborhood"
                }
              </p>
            </div>

            {/* Simulated Tabs selector */}
            <div className="grid grid-cols-2 p-1 bg-bg-base border border-border rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("login");
                  navigate("/login?tab=login");
                }}
                className={`py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  activeTab === "login"
                    ? "bg-surface text-text-primary shadow-sm"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("register");
                  navigate("/login?tab=register");
                }}
                className={`py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${
                  activeTab === "register"
                    ? "bg-surface text-text-primary shadow-sm"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Quick Demo Credentials Widget */}
            <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <Sparkles className="h-4 w-4" />
                <span>Simulate / Quick Fill Roles</span>
              </div>
              <p className="text-[11px] text-text-secondary leading-tight">
                Test different interfaces. Click a role badge to prefill mock credentials:
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => fillMockCredentials("citizen")}
                  className="flex-1 py-2 rounded-xl text-[11px] font-bold border border-border bg-surface text-text-primary hover:bg-hover-bg cursor-pointer transition-colors"
                >
                  Citizen Profile
                </button>
                <button
                  type="button"
                  onClick={() => fillMockCredentials("officer")}
                  className="flex-1 py-2 rounded-xl text-[11px] font-bold border border-border bg-surface text-text-primary hover:bg-hover-bg cursor-pointer transition-colors"
                >
                  Officer Profile
                </button>
              </div>
            </div>

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Full Name Input (Register Only) */}
              {activeTab === "register" && (
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-bold text-text-secondary">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 h-5 w-5 text-text-muted" />
                    <input
                      type="text"
                      placeholder="Sarah Jenkins"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full h-12 pl-12 pr-4 rounded-xl border bg-bg-base/40 text-sm font-semibold outline-none transition-all focus:bg-surface focus:border-primary focus:ring-4 focus:ring-primary/5 ${
                        errors.name ? "border-danger" : "border-border"
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <span className="text-xs text-danger font-medium flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </span>
                  )}
                </div>
              )}

              {/* Email Input */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold text-text-secondary">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-text-muted" />
                  <input
                    type="email"
                    placeholder="sarah.j@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full h-12 pl-12 pr-4 rounded-xl border bg-bg-base/40 text-sm font-semibold outline-none transition-all focus:bg-surface focus:border-primary focus:ring-4 focus:ring-primary/5 ${
                      errors.email ? "border-danger" : "border-border"
                    }`}
                  />
                </div>
                {errors.email && (
                  <span className="text-xs text-danger font-medium flex items-center gap-1 mt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold text-text-secondary">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 h-5 w-5 text-text-muted" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full h-12 pl-12 pr-4 rounded-xl border bg-bg-base/40 text-sm font-semibold outline-none transition-all focus:bg-surface focus:border-primary focus:ring-4 focus:ring-primary/5 ${
                      errors.password ? "border-danger" : "border-border"
                    }`}
                  />
                </div>
                {errors.password && (
                  <span className="text-xs text-danger font-medium flex items-center gap-1 mt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.password}
                  </span>
                )}
              </div>

              {/* Role Selection Dropdown */}
              <div className="flex flex-col gap-1.5 text-left">
                <label className="text-xs font-bold text-text-secondary">Select User Persona Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-border bg-bg-base/40 text-sm font-semibold outline-none transition-all focus:bg-surface focus:border-primary focus:ring-4 focus:ring-primary/5"
                >
                  <option value="citizen">Citizen Account (Report & Track)</option>
                  <option value="officer">Officer Account (Triage, Dispatch & Resolve)</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-primary text-white text-[15px] font-bold shadow-soft hover:bg-blue-700 btn-lift flex items-center justify-center cursor-pointer mt-4"
              >
                {activeTab === "login" ? "Sign In to CiviQ" : "Register Citizen Account"}
              </button>

            </form>

          </motion.div>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default Login;
