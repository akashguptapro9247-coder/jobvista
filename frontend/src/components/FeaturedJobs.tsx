import React from "react";
import { motion } from "framer-motion";
import JobCard from "./JobCard";

const FEATURED_JOBS = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "Linear",
    location: "Remote, SF",
    salary: "$140k - $190k",
    type: "Full-time",
    logo: "https://linear.app/favicon.ico",
    time: "2 hours ago",
  },
  {
    id: "2",
    title: "Lead Product Designer",
    company: "Notion",
    location: "Global Remote",
    salary: "$120k - $170k",
    type: "Contract",
    logo: "https://notion.so/favicon.ico",
    time: "4 hours ago",
  },
  {
    id: "3",
    title: "Backend Architect",
    company: "Vercel",
    location: "Hybrid, NYC",
    salary: "$160k - $220k",
    type: "Full-time",
    logo: "https://vercel.com/favicon.ico",
    time: "Just now",
  },
];

const FeaturedJobs: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured Opportunities
            </h2>
            <p className="text-slate-400">
              Hand-picked premium roles from the world's most innovative companies. 
              Find your next career-defining move here.
            </p>
          </div>
          <button className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors flex items-center gap-2">
            View All Jobs <span>→</span>
          </button>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {FEATURED_JOBS.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedJobs;
