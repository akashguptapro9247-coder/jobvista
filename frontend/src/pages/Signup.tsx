import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, User, CheckCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { useAuth, type UserRole } from "../context/AuthContext";
import { api } from "../utils/api";

const Signup: React.FC = () => {
  const { showToast } = useToast();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("candidate");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await api.post("/auth/register", { name, email, password, role });
      login(data.user.id || data.user._id, data.user.email, data.user.role, data.user.name);
      showToast(`Account created successfully!`, "success");
      navigate("/");
    } catch (err: any) {
      showToast(err.message || "Registration failed", "error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 pt-20 pb-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-10 rounded-3xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2 font-heading">Create Account</h1>
          <p className="text-slate-400">Join the thousands of professionals on JobVista</p>
        </div>

        <form className="space-y-6" onSubmit={handleSignup}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input required type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input required type="email" placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input required type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input required type="password" placeholder="••••••••" className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-indigo-500" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 bg-slate-800/20 p-6 rounded-2xl border border-slate-800">
             <h3 className="text-white font-bold text-sm">Join as:</h3>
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

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
          >
            Create Account <CheckCircle size={20} />
          </button>
        </form>

        <p className="text-center mt-8 text-slate-400 text-sm">
          Already have an account? <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-bold">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
