import React from 'react';
import { BookOpen, Quote, FileText, Clock, ExternalLink, GraduationCap } from 'lucide-react';

const Research = () => {
  // Mock data - replace these with your actual stats
  const stats = [
    { label: 'Total Publications', value: '0', icon: BookOpen, color: 'text-blue-600' },
    { label: 'Citations', value: '0', icon: Quote, color: 'text-indigo-600' },
    { label: 'H-Index', value: '0', icon: GraduationCap, color: 'text-emerald-600' },
  ];

  const upcomingPapers = [
    {
      title: "Text-Based Medical Diagnosis Explainability",
      journal: "",
      status: "In progress",
      tags: ["NLP, Healthcare, XAI"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Research Portfolio</h1>
          <p className="text-slate-600 max-w-2xl">
            Exploring the intersection of distributed systems and artificial intelligence. 
            Focused on building scalable, ethical, and efficient technological futures.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5 transition-hover hover:shadow-md">
              <div className={`p-4 rounded-xl bg-slate-50 ${stat.color}`}>
                <stat.icon size={28} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Upcoming Papers List (Takes up 2 columns) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="text-indigo-600" size={24} />
              <h2 className="text-2xl font-bold text-slate-800">Upcoming Publications</h2>
            </div>
            
            {upcomingPapers.map((paper, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 transition-colors group">
                <div className="flex justify-between items-start mb-3">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wide">
                    {paper.status}
                  </span>
                  <button className="text-slate-400 group-hover:text-indigo-600 transition-colors">
                    <ExternalLink size={18} />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 leading-snug">
                  {paper.title}
                </h3>
                <p className="text-slate-600 italic mb-4">{paper.journal}</p>
                <div className="flex gap-2">
                  {paper.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="text-xs font-medium text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar / Impact Section */}
          <div className="space-y-6">
            <div className="bg-indigo-900 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200">
              <FileText className="mb-4 opacity-50" size={32} />
              <h3 className="text-xl font-bold mb-2">Research Impact</h3>
              <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
                My work has been featured in top-tier conferences and cited across global institutions.
              </p>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-indigo-800 pb-2">
                  <span>Google Scholar</span>
                  <span className="font-mono">view profile</span>
                </li>
                <li className="flex justify-between border-b border-indigo-800 pb-2">
                  <span>ORCID ID</span>
                  <span className="font-mono">0000-000X-XXXX</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Research;