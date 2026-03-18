import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Briefcase, Clock, CheckCircle, TrendingUp, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";
import ProfileModal from "../components/ProfileModal";

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    const fetchDashboard = async () => {
      const userId = user?.id || (user as any)?._id;
      if (!userId) return;
      try {
        const data = await api.get(`/jobs/dashboard/${userId}`);
        setApplications(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [user]);

  const stats = [
    { label: "Total Applications", value: applications.length.toString(), icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Interview Calls", value: "2", icon: Clock, color: "text-purple-500", bg: "bg-purple-500/10" },
    { label: "Jobs Saved", value: "12", icon: CheckCircle, color: "text-green-500", bg: "bg-green-500/10" },
    { label: "Offer Ratio", value: "15%", icon: TrendingUp, color: "text-orange-500", bg: "bg-orange-500/10" }
  ];

  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2 font-heading">
              Welcome back, <span className="text-indigo-500">{user?.name || "User"}</span>!
            </h1>
            <p className="text-slate-400">Here's what's happening with your job search today.</p>
          </div>
          <button 
            onClick={() => setIsProfileModalOpen(true)}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
          >
            Update Profile
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-900/50 border border-slate-800 p-6 rounded-3xl"
            >
              <div className={`${stat.bg} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon size={24} className={stat.color} />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Applications List */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-white">Recent Applications</h2>
            {loading ? (
              <div className="text-slate-500">Loading your applications...</div>
            ) : applications.length > 0 ? (
              <div className="space-y-4">
                {applications.map((app: any) => (
                  <div key={app._id} className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex items-center justify-between group hover:border-slate-700 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-white font-bold">
                        {app.job?.company?.charAt(0) || "C"}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{app.job?.title || "Unknown Position"}</h4>
                        <p className="text-sm text-slate-500">{app.job?.company || "Unknown Company"}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-bold uppercase mb-1 ${
                        app.status === 'shortlisted' ? 'text-green-500' : 
                        app.status === 'rejected' ? 'text-red-500' : 'text-yellow-500'
                      }`}>
                        {app.status}
                      </div>
                      <div className="text-xs text-slate-600 flex items-center gap-1">
                        <Calendar size={12} /> {new Date(app.appliedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-900/20 border border-slate-800 rounded-2xl p-12 text-center">
                <p className="text-slate-500 mb-4">You haven't applied for any jobs yet.</p>
                <Link to="/jobs" className="text-indigo-500 font-bold">Browse Jobs</Link>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
              <h3 className="text-xl font-bold text-white mb-6">Profile Completion</h3>
              <div className="w-full bg-slate-800 h-2 rounded-full mb-4">
                <div className="bg-indigo-600 h-2 rounded-full w-[75%] shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
              </div>
              <p className="text-sm text-slate-400 mb-6">Your profile is 75% complete. Add your experience to reach 100%.</p>
              <button 
                onClick={() => setIsProfileModalOpen(true)}
                className="w-full py-3 bg-slate-800 border border-slate-700 rounded-xl text-white font-bold hover:bg-slate-700 transition-all"
              >
                Complete Profile
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-8 rounded-3xl text-white relative overflow-hidden">
               <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-2">Pro Plan</h3>
                 <p className="text-indigo-100 text-sm mb-6">Get 3x more visibility by recruiters and priority applications.</p>
                 <button className="w-full py-3 bg-white text-indigo-600 font-bold rounded-xl shadow-lg">
                   Upgrade Now
                 </button>
               </div>
               <div className="absolute -right-4 -bottom-4 opacity-20">
                 <TrendingUp size={120} />
               </div>
            </div>
          </div>
        </div>
      </div>
      
      <ProfileModal 
        isOpen={isProfileModalOpen} 
        onClose={() => setIsProfileModalOpen(false)} 
      />
    </div>
  );
};

export default Dashboard;
