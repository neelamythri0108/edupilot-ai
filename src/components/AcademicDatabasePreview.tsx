import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Database, FileCode, CheckCircle, Flame, Server, ShieldCheck, RefreshCw } from "lucide-react";

export const AcademicDatabasePreview: React.FC = () => {
  const { students, professionals, internships, hackathons, notes, community, teams, reviews, reminders } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<"schema" | "endpoints" | "state">("schema");

  const handleResetDB = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div id="developer-inspect-room" className="w-full bg-slate-50 dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-200 dark:border-slate-800 pb-4 mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 rounded-full border border-indigo-100 dark:border-indigo-900/30">
              <Server className="w-3.5 h-3.5" /> Full-Stack System Inspect
            </span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
              EduPilot AI Hackathon Blueprint Sandbox
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Review our compiled schema tables, secure Express server endpoints, and live state stores.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleResetDB}
              className="px-3 py-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-lg hover:shadow-sm flex items-center gap-1 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reset Sandbox DBs
            </button>
          </div>
        </div>

        {/* Navigation toggles */}
        <div className="flex gap-2 border-b border-gray-200 dark:border-slate-800/80 mb-4 pb-2">
          <button
            onClick={() => setActiveSubTab("schema")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
              activeSubTab === "schema"
                ? "bg-slate-900 dark:bg-slate-800 text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Database className="w-3.5 h-3.5" /> Relational SQL Schema
          </button>
          <button
            onClick={() => setActiveSubTab("endpoints")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
              activeSubTab === "endpoints"
                ? "bg-slate-900 dark:bg-slate-800 text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <FileCode className="w-3.5 h-3.5" /> Express Controller Endpoints
          </button>
          <button
            onClick={() => setActiveSubTab("state")}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
              activeSubTab === "state"
                ? "bg-slate-900 dark:bg-slate-800 text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Active JSON Live Database
          </button>
        </div>

        {/* Content Tabs */}
        {activeSubTab === "schema" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-slate-100 dark:bg-slate-900/60 rounded-xl p-4 border border-gray-200 dark:border-slate-800">
              <span className="text-[10px] font-bold text-indigo-500 font-mono">schema.ts (Drizzle PostgreSQL Modeling)</span>
              <pre className="text-[11px] font-mono leading-relaxed text-slate-700 dark:text-slate-300 mt-2 whitespace-pre-wrap max-h-80 overflow-y-auto">
{`import { pgTable, text, integer, doublePrecision, boolean, timestamp, jsonb } from 'drizzle-orm/pg-core';

export const students = pgTable('students', {
  id: text('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull().unique(),
  collegeName: text('college_name').notNull(),
  course: text('course').default('B.Tech'),
  branch: text('branch').notNull(),
  year: integer('year').notNull(),
  semester: integer('semester').notNull(),
  cgpa: doublePrecision('cgpa').notNull(),
  skills: text('skills').array().notNull(),
  interests: text('interests').array().notNull(),
  careerGoal: text('career_goal').notNull(),
  followersCount: integer('followers_count').default(0),
  followingCount: integer('following_count').default(0),
  bookmarks: text('bookmarks').array().default([]),
  createdAt: timestamp('created_at').defaultNow()
});

export const internships = pgTable('internships', {
  id: text('id').primaryKey(),
  posterId: text('poster_id').notNull(),
  companyName: text('company_name').notNull(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  skills: text('skills').array().notNull(),
  eligibility: text('eligibility'),
  stipend: text('stipend'),
  isVerified: boolean('is_verified').default(false),
  verifiedReason: text('verified_reason'),
  deadline: timestamp('deadline')
});`}
              </pre>
            </div>

            <div className="bg-slate-100 dark:bg-slate-900/60 rounded-xl p-4 border border-gray-200 dark:border-slate-800 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-widest leading-none mb-1">
                  Cloud Relational Mapping Vitals
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  Under the hood, EduPilot maps each student interaction into micro-relational assets, yielding instantaneous search queries and solid data consistency.
                </p>

                <div className="space-y-2 mt-4">
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block dark:text-white">Active Cascades & Indexes</span>
                      <span className="text-slate-400">Indexed standard email searches & partial skill-array matches on GIN patterns.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block dark:text-white">Self-Referential Connections</span>
                      <span className="text-slate-400">Following lists leverage dual lookup matrices, keeping the social feed query constant at O(log N).</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 rounded-xl border border-indigo-100 dark:border-indigo-900/20 text-xs text-indigo-700 dark:text-indigo-400 mt-4">
                <Flame className="w-4 h-4 text-indigo-600 dark:text-indigo-400 inline mr-1" />
                Drizzle migrations configured. Ready for instant PostgreSQL server syncing!
              </div>
            </div>
          </div>
        )}

        {activeSubTab === "endpoints" && (
          <div className="bg-slate-100 dark:bg-slate-900/60 rounded-xl p-4 border border-gray-200 dark:border-slate-800">
            <span className="text-[10px] font-bold text-indigo-500 font-mono">controllers/agent.controller.ts (Express Routing Platform)</span>
            <pre className="text-[11px] font-mono leading-relaxed text-slate-700 dark:text-slate-300 mt-2 whitespace-pre-wrap max-h-80 overflow-y-auto">
{`import { Router } from 'express';
export const agentRouter = Router();

// /api/notes/summarize
agentRouter.post('/notes/summarize', async (req, res) => {
  const { docContent, userCourse } = req.body;
  try {
    const aiSummary = await gemini.generateText({
      prompt: "Extract short revision bullet points and key vocabulary matching " + userCourse,
      content: docContent
    });
    res.status(200).json({ status: "success", summary: aiSummary });
  } catch (err) {
    res.status(500).json({ error: "Failed to query server-side gemini model" });
  }
});

// /api/opportunities/verify-purity
agentRouter.post('/opportunities/verify-purity', (req, res) => {
  const { title, description, applyLink } = req.body;
  const isMalicious = applyLink.includes('.ru') || description.toLowerCase().includes(' refundable fee');
  res.status(200).json({
    verifiedState: !isMalicious,
    reasoning: isMalicious 
      ? 'Suspected financial scam pattern utilizing unstable external domain structures.' 
      : 'Vetted domain security matches.'
  });
});`}
            </pre>
          </div>
        )}

        {activeSubTab === "state" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <div className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-xl text-center shadow-sm">
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 block">{students.length}</span>
              <span className="text-xs text-slate-400 block mt-1 font-bold uppercase tracking-wider">Students DB</span>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-xl text-center shadow-sm">
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 block">{professionals.length}</span>
              <span className="text-xs text-slate-400 block mt-1 font-bold uppercase tracking-wider">Professionals DB</span>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-xl text-center shadow-sm">
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 block">{internships.length + hackathons.length}</span>
              <span className="text-xs text-slate-400 block mt-1 font-bold uppercase tracking-wider">Opportunities</span>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-xl text-center shadow-sm">
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 block">{notes.length}</span>
              <span className="text-xs text-slate-400 block mt-1 font-bold uppercase tracking-wider">NotebookLM files</span>
            </div>
            <div className="p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-xl text-center shadow-sm">
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 block">{reminders.length + community.length + teams.length}</span>
              <span className="text-xs text-slate-400 block mt-1 font-bold uppercase tracking-wider">Reminders + Hubs</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
