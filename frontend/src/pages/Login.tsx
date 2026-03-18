import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { useAuth, type UserRole } from "../context/AuthContext";
import { api } from "../utils/api";

const Login: React.FC = () => {
  const { showToast } = useToast();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("candidate");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await api.post("/auth/login", { email, password });
      login(data.user.id || data.user._id, data.user.email, data.user.role, data.user.name);
      showToast(`Signed in successfully!`, "success");
      navigate("/");
    } catch (err: any) {
      showToast(err.message || "Login failed", "error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 pt-20 pb-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-10 rounded-3xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2 font-heading">Welcome Back</h1>
          <p className="text-slate-400">Enter your details to sign in to your account</p>
        </div>

        <form className="space-y-6" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                type="email" 
                required
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                type="password" 
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 bg-slate-800/20 p-6 rounded-2xl border border-slate-800">
             <h3 className="text-white font-bold text-sm">Sign in as:</h3>
             <div className="grid grid-cols-2 gap-4">
                <label className="cursor-pointer">
                   <input type="radio" name="role" value="candidate" checked={role === "candidate"} onChange={() => setRole("candidate")} className="hidden peer" />
                   <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl text-center peer-checked:bg-indigo-600/20 peer-checked:border-indigo-500 peer-checked:text-white text-slate-400 font-semibold transition-all">
                     Candidate
                   </div>
                </label>
                <label className="cursor-pointer">
                   <input type="radio" name="role" value="employer" checked={role === "employer"} onChange={() => setRole("employer")} className="hidden peer" />
                   <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl text-center peer-checked:bg-indigo-600/20 peer-checked:border-indigo-500 peer-checked:text-white text-slate-400 font-semibold transition-all">
                     Employer
                   </div>
                </label>
             </div>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 cursor-pointer text-slate-400">
              <input type="checkbox" className="accent-indigo-500" /> Remember me
            </label>
            <a href="#" className="text-indigo-400 hover:text-indigo-300">Forgot password?</a>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
          >
            Sign In <LogIn size={20} />
          </button>
        </form>

        <p className="text-center mt-8 text-slate-400 text-sm">
          Don't have an account? <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 font-bold">Sign up for free</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
