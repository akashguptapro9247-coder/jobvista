import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code, Palette, Megaphone, Globe, Database, Briefcase, Zap, Heart } from "lucide-react";

const MotionLink = motion(Link);

const CATEGORIES = [
  { name: "Engineering", icon: Code, count: "4.2k" },
  { name: "Design", icon: Palette, count: "1.8k" },
  { name: "Marketing", icon: Megaphone, count: "1.2k" },
  { name: "Remote", icon: Globe, count: "8.5k" },
  { name: "Data Science", icon: Database, count: "900" },
  { name: "Finance", icon: Briefcase, count: "1.1k" },
  { name: "Sales", icon: Zap, count: "2.4k" },
  { name: "Healthcare", icon: Heart, count: "1.5k" },
];

const CategoryPills: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950 px-6 border-t border-slate-900">
      <div className="container mx-auto">
        <h3 className="text-xl font-semibold text-white mb-10 text-center md:text-left">
          Browse by Category
        </h3>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          {CATEGORIES.map((cat, index) => (
            <MotionLink
              to={`/jobs?category=${cat.name}`}
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ 
                y: -5, 
                backgroundColor: "rgba(99, 102, 241, 0.1)",
                borderColor: "rgba(99, 102, 241, 0.4)"
              }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 transition-all shadow-sm no-underline"
            >
              <cat.icon size={18} className="text-indigo-500" />
              <span className="font-medium">{cat.name}</span>
              <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full ml-1">
                {cat.count}
              </span>
            </MotionLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryPills;
