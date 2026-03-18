import React from "react";
import { motion } from "framer-motion";
import { Bell, Shield } from "lucide-react";

const Notifications: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900/40 border border-slate-800 p-16 rounded-3xl"
        >
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-8 text-indigo-500">
            <Bell size={40} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">No Notifications Yet</h1>
          <p className="text-slate-400 mb-10 max-w-sm mx-auto">
            We'll notify you when companies view your applications or new jobs match your preferences.
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <Shield size={16} /> <span>Your data is secure and encrypted</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Notifications;
