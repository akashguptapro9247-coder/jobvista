import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, ChevronLeft, Globe, Users, Building } from "lucide-react";
import ApplyModal from "../components/ApplyModal";
import { useAuth } from "../context/AuthContext";
import { api } from "../utils/api";

const JobDetail: React.FC = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await api.get(`/jobs/${id}`);
        setJob(data);
      } catch (err) {
        console.error("Job load error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) return <div className="pt-32 min-screen bg-slate-950 text-slate-500 text-center">Loading job details...</div>;
  if (!job) return <div className="pt-32 min-screen bg-slate-950 text-slate-500 text-center">Job not found. <Link to="/jobs">Back home</Link></div>;

  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen px-6">
      <div className="container mx-auto max-w-5xl">
        <Link 
          to="/jobs" 
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group no-underline"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div className="flex items-center gap-4">
                  {job.logo && (
                    <img src={job.logo} alt={job.company} className="w-16 h-16 rounded-2xl bg-white p-2 object-contain" />
                  )}
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{job.title}</h1>
                    <div className="flex flex-wrap gap-4 text-slate-400">
                      <span className="flex items-center gap-1.5"><Building size={18} className="text-indigo-500" /> {job.company}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={18} className="text-indigo-500" /> {job.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                   <div className="text-2xl font-bold text-white">{job.salary}</div>
                   <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">{job.type}</span>
                </div>
              </div>

              <div className="h-[1px] bg-slate-800 w-full mb-8" />

              <div className="prose prose-invert max-w-none space-y-8">
                <section>
                  <h3 className="text-xl font-bold text-white mb-4">About the role</h3>
                  <p className="text-slate-400 leading-relaxed text-lg">
                    {job.description}
                  </p>
                </section>

                {job.responsibilities?.length > 0 && (
                  <section>
                    <h3 className="text-xl font-bold text-white mb-4">Responsibilities</h3>
                    <ul className="space-y-3">
                      {job.responsibilities.map((item: string, i: number) => (
                        <li key={i} className="flex gap-3 text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {job.requirements?.length > 0 && (
                  <section>
                    <h3 className="text-xl font-bold text-white mb-4">Requirements</h3>
                    <ul className="space-y-3">
                      {job.requirements.map((item: string, i: number) => (
                        <li key={i} className="flex gap-3 text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {job.benefits?.length > 0 && (
                  <section>
                    <h3 className="text-xl font-bold text-white mb-4">Benefits</h3>
                    <ul className="space-y-3">
                      {job.benefits.map((item: string, i: number) => (
                        <li key={i} className="flex gap-3 text-slate-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

              {user?.role === "candidate" ? (
                <button 
                  onClick={() => setIsApplyModalOpen(true)}
                  className="mt-12 w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25"
                >
                  Apply for this Position
                </button>
              ) : user?.role === "employer" ? (
                <div className="mt-12 w-full py-4 bg-slate-800 text-slate-400 font-bold rounded-xl text-center border border-slate-700">
                  Employers cannot apply for jobs
                </div>
              ) : (
                <Link to="/login" className="block mt-12 w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-center no-underline shadow-lg shadow-indigo-500/20 transition-all">
                   Sign in to Apply
                </Link>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl sticky top-32"
             >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white text-3xl font-bold">
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">{job.company}</h4>
                    <span className="text-sm text-slate-500">Official Company Profile</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-2"><Globe size={16} /> Website</span>
                    <a href="#" className="text-indigo-400 hover:text-indigo-300 font-medium">{job.company.toLowerCase()}.com</a>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-2"><Users size={16} /> HQ</span>
                    <span className="text-white font-medium">{job.location}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                  {job.aboutCompany || `Empowering teams with excellence and high-quality solutions at ${job.company}.`}
                </p>

                <button className="w-full py-3 bg-slate-800 border border-slate-700 hover:border-slate-600 text-white font-semibold rounded-xl transition-all">
                  View Company Profile
                </button>
             </motion.div>
          </aside>
        </div>
      </div>
      
      <ApplyModal 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)} 
        jobTitle={job.title} 
        jobId={job._id}
      />
    </div>
  );
};

export default JobDetail;
