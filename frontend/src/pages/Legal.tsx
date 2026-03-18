import React from "react";
import { motion } from "framer-motion";
import { Shield, FileText, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Legal: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen px-6">
      <div className="container mx-auto max-w-4xl">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/50 border border-slate-800 p-12 rounded-3xl"
        >
          <div className="flex items-center gap-4 mb-10">
             <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-500">
               <Shield size={24} />
             </div>
             <h1 className="text-4xl font-bold text-white font-heading">Legal Information</h1>
          </div>

          <div className="prose prose-invert max-w-none space-y-10">
             <section>
                <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                   <FileText size={20} className="text-indigo-500" /> Terms of Service
                </div>
                <p className="text-slate-400 leading-relaxed">
                   By using JobVista, you agree to follow our terms. We provide a platform for employers 
                   to find candidates and for candidates to find jobs. We are not responsible for the 
                   content of the job posts or the conduct of either party.
                </p>
             </section>

             <section>
                <div className="flex items-center gap-2 text-xl font-bold text-white mb-4">
                   <Shield size={20} className="text-indigo-500" /> Privacy Policy
                </div>
                <p className="text-slate-400 leading-relaxed">
                   Your privacy is important to us. We collect minimal data to provide our services. 
                   We do not sell your personal information to third parties. All data is encrypted 
                   and stored securely.
                </p>
             </section>

             <div className="pt-10 border-t border-slate-800 text-slate-500 text-sm">
                Last updated: March 2026
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Legal;
