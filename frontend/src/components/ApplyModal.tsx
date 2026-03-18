import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Send } from "lucide-react";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  jobId: string;
}

const ApplyModal: React.FC<ApplyModalProps> = ({ isOpen, onClose, jobTitle, jobId }) => {
  const { showToast } = useToast();
  const { user, addNotification } = useAuth();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Current user state in Modal:", user);
    
    // Check both id and _id just in case
    const userId = user?.id || (user as any)?._id;

    if (!userId) {
      showToast("Please sign in to apply", "error");
      return;
    }

    setLoading(true);
    try {
      await api.post("/jobs/apply", {
        job: jobId,
        candidate: userId,
        status: "pending"
      });
      addNotification();
      showToast(`Application for ${jobTitle} sent successfully!`, "success");
      onClose();
    } catch (err: any) {
      showToast(err.message || "Failed to submit application", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-slate-900 border border-slate-800 p-8 rounded-3xl z-[101] shadow-2xl shadow-indigo-500/10"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Apply for {jobTitle}</h2>
              <button 
                onClick={onClose}
                className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-lg transition-colors"
                disabled={loading}
              >
                <X size={20} />
              </button>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Name</label>
                  <input type="text" readOnly value={user?.name || ""} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-slate-400 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email</label>
                  <input type="email" readOnly value={user?.email || ""} className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-slate-400 cursor-not-allowed" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Resume / CV</label>
                <div className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-2xl p-8 transition-all cursor-pointer bg-slate-800/20 group">
                  <input type="file" className="hidden" id="resume-upload" onChange={handleFileChange} />
                  <label htmlFor="resume-upload" className="flex flex-col items-center gap-2 cursor-pointer">
                    <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-400 group-hover:text-indigo-400 transition-colors">
                      <Upload size={20} />
                    </div>
                    <span className="text-slate-400 text-sm">
                      {file ? `Selected: ${file.name}` : "Upload PDF or DOCX (max 5MB)"}
                    </span>
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Cover Letter (Optional)</label>
                <textarea rows={3} placeholder="Tell us why you are a good fit..." className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500"></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
              >
                {loading ? "Submitting..." : "Submit Application"} <Send size={18} />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ApplyModal;
