import React, { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import { Search, Filter, Check } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { api } from "../utils/api";

const JobListings: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const data = await api.get("/jobs");
        setJobs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) {
      setSearchQuery(category);
    }
  }, [searchParams]);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (job.category && job.category.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(job.level);
    return matchesSearch && matchesLevel;
  });

  const toggleLevel = (level: string) => {
    setSelectedLevels(prev => 
      prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
    );
  };

  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <h1 className="text-4xl font-bold text-white font-heading">All Opportunities</h1>
          <div className="relative w-full md:w-96">
             <input 
               type="text" 
               placeholder="Search jobs or companies..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-4 flex pl-12 pr-4 text-white focus:outline-none focus:border-indigo-500 transition-all"
             />
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 bg-slate-900/50 border border-slate-800 p-8 rounded-3xl h-fit sticky top-32">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Filter size={18} className="text-indigo-500" /> Filters
            </h2>
            <div className="space-y-8">
              <div>
                <label className="text-sm font-bold text-slate-400 block mb-4 uppercase tracking-wider">Experience Level</label>
                <div className="space-y-3">
                  {["Entry", "Mid", "Senior", "Lead"].map(level => (
                    <label key={level} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          checked={selectedLevels.includes(level)}
                          onChange={() => toggleLevel(level)}
                          className="peer w-5 h-5 opacity-0 absolute cursor-pointer" 
                        />
                        <div className="w-5 h-5 bg-slate-800 border border-slate-700 rounded peer-checked:bg-indigo-600 peer-checked:border-indigo-600 transition-all flex items-center justify-center">
                          <Check size={14} className="text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                        </div>
                      </div>
                      <span className="text-slate-400 group-hover:text-slate-200 transition-colors">{level}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Listings Area */}
          <div className="flex-1">
             {loading ? (
               <div className="text-slate-500 text-center py-20">Loading jobs...</div>
             ) : filteredJobs.length > 0 ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {filteredJobs.map((job) => (
                   <JobCard key={job._id || job.id} job={job} />
                 ))}
               </div>
             ) : (
               <div className="bg-slate-900/30 border border-slate-800 rounded-3xl p-20 text-center">
                 <p className="text-slate-500 text-lg">No jobs found matching your criteria.</p>
                 <button 
                   onClick={() => { setSearchQuery(""); setSelectedLevels([]); }}
                   className="mt-4 text-indigo-400 hover:text-indigo-300 font-bold"
                 >
                   Clear all filters
                 </button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListings;
