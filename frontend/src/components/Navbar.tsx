import React, { useState, useEffect } from "react";
import { Search, Bell, User, Menu, X, Briefcase, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated, unreadCount, clearNotifications } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20 group-hover:scale-105 transition-transform">
            <Briefcase className="text-white" size={22} />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Job<span className="text-indigo-500">Vista</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          <Link to="/jobs" className="text-slate-300 hover:text-white font-medium transition-colors no-underline">Find Jobs</Link>
          <Link to="/dashboard" className="text-slate-300 hover:text-white font-medium transition-colors no-underline">Dashboard</Link>
          <Link to="/jobs?category=Companies" className="text-slate-300 hover:text-white font-medium transition-colors no-underline">Companies</Link>
          <Link to="/legal" className="text-slate-300 hover:text-white font-medium transition-colors no-underline">Resources</Link>
          {user?.role === "employer" && (
            <Link to="/post-job" className="text-indigo-400 hover:text-indigo-300 font-bold transition-colors no-underline">Post a Job</Link>
          )}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-6">
          <Link to="/jobs" className="text-slate-400 hover:text-white transition-colors">
            <Search size={22} />
          </Link>
          <Link 
            to="/notifications" 
            onClick={clearNotifications}
            className="text-slate-400 hover:text-white transition-colors relative"
          >
            <Bell size={22} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-slate-950 text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </Link>
          <div className="h-6 w-[1px] bg-slate-800 mx-2" />
          
          {isAuthenticated ? (
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-white font-bold px-6 py-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition-all no-underline"
            >
              <LogOut size={18} /> Logout
            </button>
          ) : (
            <Link 
              to="/login"
              className="flex items-center gap-2 text-white font-bold px-6 py-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition-all no-underline"
            >
              <User size={18} /> Sign In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-900 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6 text-center">
              <Link to="/jobs" className="text-xl text-slate-300 no-underline" onClick={() => setIsMobileMenuOpen(false)}>Find Jobs</Link>
              <Link to="/dashboard" className="text-xl text-slate-300 no-underline" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
              <Link to="/notifications" className="text-xl text-slate-300 no-underline" onClick={() => setIsMobileMenuOpen(false)}>Notifications</Link>
              <Link to="/post-job" className={`${user?.role === "employer" ? "block" : "hidden"} text-xl font-bold text-indigo-400 no-underline`} onClick={() => setIsMobileMenuOpen(false)}>Post a Job</Link>
              <div className="h-[1px] bg-slate-900 w-full" />
              {isAuthenticated ? (
                <button 
                  onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                  className="py-4 bg-slate-800 text-white font-bold rounded-xl"
                >
                  Logout
                </button>
              ) : (
                <Link 
                  to="/login" 
                  className="py-4 bg-indigo-600 text-white font-bold rounded-xl no-underline"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
