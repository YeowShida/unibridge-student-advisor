import React, { useState } from "react";
import { UTEM_HANDBOOK, SCHOLARSHIP_INFO } from "../data/utemInfo";
import { BookOpen, GraduationCap, Users, Calendar, Wallet, ExternalLink, ChevronRight, Grid } from "lucide-react";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

const SECTIONS = [
  { id: "academic", label: "Academic System", icon: Calendar },
  { id: "grading", label: "Grading & Standing", icon: GraduationCap },
  { id: "programs", label: "FTMK Programs", icon: BookOpen },
  { id: "clubs", label: "Student Clubs", icon: Users },
  { id: "events", label: "Campus Life", icon: Grid },
  { id: "financing", label: "Scholarships", icon: Wallet },
];

export default function InfoHub() {
  const [activeTab, setActiveTab] = useState("academic");

  return (
    <div className="flex flex-col h-full bg-white lg:rounded-[32px] natural-shadow lg:border border-sage/5 overflow-hidden">
      {/* Scrollable Navigation */}
      <div className="flex overflow-x-auto no-scrollbar border-b border-cream bg-white px-2 lg:px-4 shrink-0">
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveTab(section.id)}
            className={cn(
              "flex flex-col items-center gap-1.5 px-5 lg:px-6 py-4 lg:py-6 transition-all min-w-fit relative group min-h-[72px] lg:min-h-[84px] justify-center",
              activeTab === section.id 
                ? "text-olive" 
                : "text-sage/50 hover:text-sage"
            )}
          >
            <section.icon size={18} className={cn("transition-transform group-hover:scale-110 shrink-0", activeTab === section.id ? "text-olive" : "")} />
            <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest leading-none mt-1">{section.label}</span>
            {activeTab === section.id && (
              <motion.div 
                layoutId="activeTabIndicator" 
                className="absolute bottom-0 left-4 right-4 h-1 bg-olive rounded-t-full" 
              />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-5 lg:p-8 space-y-6 lg:space-y-8 bg-white no-scrollbar">
        {activeTab === "academic" && (
          <div className="space-y-5 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h3 className="text-lg lg:text-xl font-bold text-bark flex items-center gap-2">
                <Calendar className="text-olive" size={20} />
                Semester Structure
              </h3>
              <p className="text-[11px] lg:text-xs text-sage mt-1">Academic cycle breakdown at UTeM.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="p-5 bg-cream rounded-2xl border border-sage/10">
                <h4 className="text-[10px] lg:text-xs font-black text-olive uppercase tracking-widest mb-3 lg:mb-4">Regular Semester</h4>
                <div className="space-y-3 lg:space-y-3.5">
                  {UTEM_HANDBOOK.academicSystem.regularSemester.breakdown.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs lg:text-sm font-medium">
                      <span className="text-bark/70">{item.phase}</span>
                      <span className="font-mono font-bold text-sage bg-white/80 px-2 py-0.5 rounded text-[10px] lg:text-[11px] border border-sage/5">
                        {item.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-5 bg-clay/5 rounded-2xl border border-clay/10">
                <h4 className="text-[10px] lg:text-xs font-black text-clay uppercase tracking-widest mb-3 lg:mb-4">Short Semester</h4>
                <div className="space-y-3 lg:space-y-3.5">
                  {UTEM_HANDBOOK.academicSystem.shortSemester.breakdown.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-xs lg:text-sm font-medium">
                      <span className="text-bark/70">{item.phase}</span>
                      <span className="font-mono font-bold text-clay bg-white/80 px-2 py-0.5 rounded text-[10px] lg:text-[11px] border border-clay/5">
                        {item.duration}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "grading" && (
          <div className="space-y-5 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h3 className="text-lg lg:text-xl font-bold text-bark flex items-center gap-2">
                <GraduationCap className="text-olive" size={20} />
                Academic Standing
              </h3>
              <p className="text-[11px] lg:text-xs text-sage mt-1">GPA/CGPA status effects.</p>
            </div>

            <div className="grid gap-3">
              {UTEM_HANDBOOK.academicStanding.map((s) => (
                <div key={s.code} className="group flex items-center gap-4 lg:gap-5 p-4 bg-cream/40 hover:bg-cream rounded-2xl transition-all border border-sage/5">
                  <div className={cn(
                    "w-10 h-10 lg:w-12 lg:h-12 rounded-xl flex items-center justify-center font-black shadow-sm shrink-0",
                    s.code === "KB" ? "bg-sage text-white" : 
                    s.code === "KS" ? "bg-clay text-white" : "bg-bark text-white"
                  )}>
                    {s.code}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-bark text-sm lg:text-base truncate">{s.name}</div>
                    <div className="text-[9px] lg:text-[10px] text-sage font-black uppercase tracking-widest mt-0.5">{s.criteria}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 lg:p-6 bg-gradient-to-br from-olive to-olive/80 text-white rounded-[24px] shadow-lg relative overflow-hidden group">
               <div className="relative z-10">
                 <h4 className="font-black text-white/30 uppercase tracking-[0.2em] text-[8px] lg:text-[9px] mb-1">Dean's List Award</h4>
                 <div className="text-2xl lg:text-3xl font-black">{UTEM_HANDBOOK.deansList}</div>
                 <p className="text-[10px] lg:text-[11px] text-white/70 mt-2 italic font-medium leading-relaxed max-w-[240px]">
                   Academic excellence recognition per semester.
                 </p>
               </div>
               <GraduationCap className="absolute -right-6 -bottom-6 text-white/5 transform group-hover:scale-110 transition-transform" size={140} />
            </div>
          </div>
        )}

        {activeTab === "programs" && (
          <div className="space-y-5 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
              <h3 className="text-lg lg:text-xl font-bold text-bark flex items-center gap-2">
                <BookOpen className="text-olive" size={20} />
                FTMK Programs
              </h3>
              <p className="text-[11px] lg:text-xs text-sage mt-1">Faculty specializations.</p>
            </div>
            <div className="grid gap-3 lg:gap-4">
              {UTEM_HANDBOOK.programs.map((p) => (
                <div key={p.code} className="p-4 lg:p-5 bg-cream hover:bg-white border border-sage/5 rounded-2xl hover:natural-shadow transition-all group">
                  <span className="text-[8px] lg:text-[9px] font-black text-olive bg-olive/10 px-2 py-0.5 rounded uppercase tracking-widest">{p.code}</span>
                  <h4 className="font-bold text-bark mt-2 lg:mt-3 leading-tight group-hover:text-olive transition-colors text-sm lg:text-base">{p.name}</h4>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ... other tabs would use the same theme: cream bg, clay/olive accents ... */}
        {activeTab === "clubs" && (
          <div className="space-y-5 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
              <h3 className="text-lg lg:text-xl font-bold text-bark flex items-center gap-2">
                <Users className="text-olive" size={20} />
                Student Community
              </h3>
              <p className="text-[11px] lg:text-xs text-sage mt-1">Student-led organizations.</p>
            </div>
            <div className="grid gap-3 lg:gap-4 sm:grid-cols-2">
               {UTEM_HANDBOOK.clubs.map((c) => (
                 <div key={c.name} className="p-4 lg:p-5 bg-cream/50 rounded-2xl border border-sage/5 hover:border-clay/30 transition-all">
                   <h4 className="font-bold text-bark text-sm lg:text-base">{c.name}</h4>
                   <p className="text-[11px] lg:text-xs text-sage mt-2 leading-relaxed">{c.description}</p>
                 </div>
               ))}
            </div>
          </div>
        )}
        
        {activeTab === "events" && (
          <div className="space-y-5 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div>
              <h3 className="text-lg lg:text-xl font-bold text-bark flex items-center gap-2">
                <Grid className="text-olive" size={20} />
                Campus Schedule
              </h3>
              <p className="text-[11px] lg:text-xs text-sage mt-1">Activity milestones at UTeM.</p>
            </div>
            <div className="space-y-2 lg:space-y-3">
               {UTEM_HANDBOOK.campusLife?.events.map((e) => (
                 <div key={e.name} className="flex items-center gap-3 lg:gap-4 p-4 lg:p-5 bg-white border border-sage/5 rounded-2xl hover:natural-shadow transition-all group relative overflow-hidden">
                   <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl bg-cream flex flex-col items-center justify-center text-olive border border-sage/5 shrink-0 shadow-inner">
                     <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-tighter">{e.date.split(' ')[0]}</span>
                     <span className="text-sm lg:text-base font-black leading-none mt-0.5">{e.date.split(' ')[1].replace(',', '')}</span>
                   </div>
                   <div className="flex-1 min-w-0">
                     <h4 className="font-bold text-bark truncate text-sm lg:text-base">{e.name}</h4>
                     <span className="text-[9px] lg:text-[10px] font-black text-clay uppercase tracking-[0.1em] mt-0.5 block">{e.type}</span>
                   </div>
                   <button className="opacity-0 translate-x-4 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 p-2 text-sage hover:text-olive transition-all h-[44px] w-[44px] flex items-center justify-center">
                     <ExternalLink size={16} />
                   </button>
                 </div>
               ))}
            </div>
          </div>
        )}

        {activeTab === "financing" && (
          <div className="space-y-5 lg:space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h3 className="text-lg lg:text-xl font-bold text-bark flex items-center gap-2">
                <Wallet className="text-olive" size={20} />
                Financial Support
              </h3>
              <p className="text-[11px] lg:text-xs text-sage mt-1">Loans and sponsorships.</p>
            </div>

            <div className="space-y-4">
              <div className="p-5 lg:p-6 rounded-[24px] border border-sage/10 bg-cream group">
                <div className="flex justify-between items-center mb-4 lg:mb-5">
                  <h4 className="text-[11px] lg:text-sm font-black text-olive uppercase tracking-[0.1em] lg:tracking-[0.2em] italic">PTPTN Help</h4>
                  <a href={SCHOLARSHIP_INFO.ptptn.portal} target="_blank" rel="noreferrer" className="text-sage hover:text-olive flex items-center gap-1.5 transition-colors min-h-[44px] px-2">
                    <span className="text-[9px] lg:text-[10px] font-bold uppercase tracking-wider">Layar Portal</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
                <div className="space-y-3 lg:space-y-4">
                  {SCHOLARSHIP_INFO.ptptn.keyPoints.map((point, i) => (
                    <div key={i} className="flex gap-4 text-[11px] lg:text-xs text-bark/80 leading-relaxed font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-olive mt-1 lg:mt-1.5 shrink-0" />
                      {point}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 lg:p-6 rounded-[24px] border border-clay/10 bg-white natural-shadow group">
                <div className="flex justify-between items-center mb-4 lg:mb-5">
                  <h4 className="text-[11px] lg:text-sm font-black text-clay uppercase tracking-[0.1em] lg:tracking-[0.2em] italic">JPA Sponsor</h4>
                  <a href={SCHOLARSHIP_INFO.jpa.portal} target="_blank" rel="noreferrer" className="text-clay/60 hover:text-clay flex items-center gap-1.5 transition-colors min-h-[44px] px-2">
                    <span className="text-[9px] lg:text-[10px] font-bold uppercase tracking-wider">Layar Portal</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
                <p className="text-[11px] lg:text-xs text-bark/80 leading-relaxed mb-5 lg:mb-6 font-medium">
                  {SCHOLARSHIP_INFO.jpa.focus}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SCHOLARSHIP_INFO.jpa.commonPrograms.map(p => (
                    <span key={p} className="text-[8px] lg:text-[9px] font-black bg-cream text-clay border border-clay/5 px-2 lg:px-3 py-1 lg:py-1.5 rounded-full shadow-sm">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer Branding */}
      <div className="p-6 bg-white border-t border-cream flex items-center justify-between text-[9px] text-sage/40 font-black uppercase tracking-[0.3em]">
         <div className="flex items-center gap-2">
           <div className="w-1 h-1 bg-sage rounded-full" />
           UniBridge Hub
         </div>
         <span>UTeM FTMK 2026</span>
      </div>
    </div>
  );
}
