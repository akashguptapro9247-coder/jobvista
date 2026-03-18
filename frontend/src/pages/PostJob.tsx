import { motion } from "framer-motion";
import { Briefcase, MapPin, DollarSign, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const PostJob: React.FC = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Job posted successfully!", "success");
    navigate("/jobs");
  };
  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900/40 border border-slate-800 p-10 rounded-3xl"
        >
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-white mb-2 font-heading">Post a New Job</h1>
            <p className="text-slate-400">Find the right talent for your company</p>
          </div>

          <form className="space-y-8" onSubmit={handlePostJob}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">Job Title</label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input required type="text" placeholder="e.g. Senior Backend Engineer" className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">Company Name</label>
                <input required type="text" placeholder="e.g. Acme Corp" className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-indigo-500" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input required type="text" placeholder="e.g. Remote, NYC" className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-300">Salary Range</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input required type="text" placeholder="e.g. $120k - $150k" className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-white focus:outline-none focus:border-indigo-500" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">Job Description</label>
              <textarea 
                required
                rows={6}
                placeholder="Describe the role, responsibilities, and requirements..." 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-indigo-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
            >
              Post Job Now <Send size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default PostJob;
