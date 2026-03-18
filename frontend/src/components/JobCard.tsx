import { motion } from "framer-motion";
import { MapPin, Clock, DollarSign, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

interface Job {
  id?: string;
  _id?: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  logo: string;
  time?: string;
}

const JobCard: React.FC<{ job: Job }> = ({ job }) => {
  return (
    <Link to={`/jobs/${job._id || job.id}`} className="block no-underline">
      <motion.div
        whileHover={{ y: -10, scale: 1.02 }}
        className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-indigo-500/50 p-6 rounded-2xl transition-all duration-300 overflow-hidden h-full"
      >
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ExternalLink className="text-indigo-400" size={20} />
      </div>

      <div className="flex items-start gap-4 mb-6">
        <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center text-2xl overflow-hidden border border-slate-700">
          <img src={job.logo} alt={job.company} className="w-full h-full object-cover" 
               onError={(e) => { (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${job.company}&background=6366f1&color=fff`; }} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
            {job.title}
          </h3>
          <p className="text-slate-400 font-medium">{job.company}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-y-3 mb-6">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} className="text-indigo-500/60" /> {job.location}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock size={16} className="text-indigo-500/60" /> {job.time || "Recently"}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <DollarSign size={16} className="text-indigo-500/60" /> {job.salary}
        </div>
        <div className="flex items-center">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {job.type}
          </span>
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        className="w-full py-3 bg-slate-800 hover:bg-indigo-600 text-white font-semibold rounded-xl transition-all border border-slate-700 hover:border-indigo-500"
      >
        Easy Apply
      </motion.button>

      {/* Hover Glow */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-600/10 blur-[50px] group-hover:bg-indigo-600/20 transition-all rounded-full" />
      </motion.div>
    </Link>
  );
};

export default JobCard;
