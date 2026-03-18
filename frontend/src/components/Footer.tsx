import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Twitter, Linkedin, Github, Mail } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Briefcase className="text-white" size={18} />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Job<span className="text-indigo-500">Vista</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Connecting the world's best talent with the most innovative companies. 
              Build the future with JobVista.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "For Candidates", links: ["Browse Jobs", "Job Alerts", "Career Advice", "Companies"] },
            { title: "For Employers", links: ["Post a Job", "Browse Candidates", "Employer Dashboard", "Pricing"] },
            { title: "Support", links: ["Help Center", "Privacy Policy", "Terms of Service", "Contact Us"] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="text-white font-bold mb-6">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2026 JobVista Inc. All rights reserved.
          </p>
              <ul className="space-y-4">
                <li><Link to="/legal" className="text-slate-400 hover:text-white transition-colors no-underline">Terms of Service</Link></li>
                <li><Link to="/legal" className="text-slate-400 hover:text-white transition-colors no-underline">Privacy Policy</Link></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors no-underline">Cookie Policy</a></li>
              </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
