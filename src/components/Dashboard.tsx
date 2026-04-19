import React from "react";
import { UTEM_HANDBOOK } from "../data/utemInfo";
import { Calendar, Wallet, CheckCircle2, AlertCircle, ArrowRight, Bell, Sparkles, TrendingUp, ExternalLink } from "lucide-react";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

const STUDENT_STATUS = {
  name: "Iman Daniel",
  program: "Bachelor of Computer Science (Software Development)",
  semester: "4",
  cgpa: "3.82",
  ptptn: {
    status: "Active",
    disbursementStatus: "Successful",
    nextDisbursement: "Oct 25, 2026",
    loanAmount: "RM 3,500.00 / Sem",
    repaymentStatus: "Grace Period",
    sspnBalance: "RM 1,240.00"
  }
};

export default function Dashboard() {
  return (
    <div className="h-full overflow-y-auto pr-0 lg:pr-2 no-scrollbar space-y-6 lg:space-y-8 pb-12">
      {/* Header Greeting */}
      <div className="flex justify-between items-start px-1">
        <div>
          <h2 className="text-2xl lg:text-3xl font-black text-bark tracking-tight leading-tight">Selamat Datang, {STUDENT_STATUS.name}.</h2>
          <p className="text-xs lg:text-sm text-sage font-medium mt-1">Here is your academic and financial summary at UTeM.</p>
        </div>
        <div className="p-3 bg-white rounded-2xl natural-shadow border border-sage/5 text-sage relative group hover:scale-105 transition-transform shrink-0">
          <Bell size={20} />
          <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-clay rounded-full border-2 border-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {/* PTPTN Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[28px] lg:rounded-[32px] p-6 lg:p-8 natural-shadow border border-sage/5 relative overflow-hidden group"
        >
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <div className="w-12 h-12 bg-olive rounded-2xl flex items-center justify-center text-white shadow-lg shadow-olive/20 group-hover:scale-110 transition-transform">
                <Wallet size={24} />
              </div>
              <span className="px-3 py-1 bg-sage/10 text-olive text-[9px] lg:text-[10px] font-black uppercase tracking-widest rounded-full">
                PTPTN Loan
              </span>
            </div>

            <div className="space-y-0.5">
              <div className="text-[9px] lg:text-[10px] font-black text-sage uppercase tracking-[0.2em]">Current Status</div>
              <div className="text-xl lg:text-2xl font-black text-bark flex items-center gap-2">
                {STUDENT_STATUS.ptptn.status}
                <CheckCircle2 size={18} className="text-olive" />
              </div>
            </div>

            <div className="mt-6 lg:mt-8 grid grid-cols-2 gap-4 lg:gap-6">
              <div>
                <div className="text-[9px] lg:text-[10px] font-black text-sage uppercase tracking-[0.2em] mb-1">Disbursement</div>
                <div className="text-xs lg:text-sm font-bold text-bark">{STUDENT_STATUS.ptptn.disbursementStatus}</div>
              </div>
              <div>
                <div className="text-[9px] lg:text-[10px] font-black text-sage uppercase tracking-[0.2em] mb-1">Duration</div>
                <div className="text-xs lg:text-sm font-bold text-bark">Sem {STUDENT_STATUS.semester} of 8</div>
              </div>
            </div>

            <div className="mt-6 lg:mt-8 p-4 lg:p-5 bg-cream rounded-2xl flex items-center justify-between group-hover:bg-cream/40 transition-colors">
              <div>
                <div className="text-[8px] lg:text-[9px] font-black text-olive uppercase tracking-widest mb-1">Next Payout</div>
                <div className="text-xs lg:text-sm font-bold text-bark">{STUDENT_STATUS.ptptn.nextDisbursement}</div>
              </div>
              <div className="text-right">
                <div className="text-[8px] lg:text-[9px] font-black text-olive uppercase tracking-widest mb-1">Amount</div>
                <div className="text-xs lg:text-sm font-bold text-bark font-mono">{STUDENT_STATUS.ptptn.loanAmount}</div>
              </div>
            </div>

            <button
              onClick={() => window.open('https://myptptn.ptptn.gov.my/', '_blank')}
              className="w-full mt-6 py-4 bg-olive text-white rounded-2xl text-sm font-bold shadow-xl shadow-olive/10 hover:shadow-olive/20 transition-all flex items-center justify-center gap-2 group/btn min-h-[52px]"
            >
              View on myPTPTN
              <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
          {/* Background Decorative */}
          <Wallet className="absolute -right-12 -bottom-12 text-sage/5 transform rotate-12 group-hover:rotate-6 transition-transform" size={200} />
        </motion.div>

        {/* Academic Performance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-4 lg:gap-6"
        >
          <div className="bg-clay rounded-[28px] lg:rounded-[32px] p-6 lg:p-8 text-white relative overflow-hidden group flex-1 min-h-[220px]">
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl group-hover:scale-110 transition-transform">
                  <TrendingUp size={24} />
                </div>
                <div className="text-[9px] lg:text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-white/10 rounded-full">Scholar Potential</div>
              </div>

              <div className="flex-1">
                <div className="text-[9px] lg:text-[10px] font-black text-white/60 uppercase tracking-[0.2em] mb-1">Current CGPA</div>
                <div className="text-4xl lg:text-5xl font-black leading-none">{STUDENT_STATUS.cgpa}</div>
                <p className="text-[11px] lg:text-xs text-white/80 mt-3 leading-relaxed font-medium">
                  You are 0.18 points away from First Class honours.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-7 h-7 lg:w-8 lg:h-8 rounded-full border-2 border-clay bg-cream/20 backdrop-blur-sm" />
                  ))}
                </div>
                <span className="text-[9px] lg:text-[10px] font-bold">Top 5% in Software Dev</span>
              </div>
            </div>
            <Sparkles className="absolute -right-8 -bottom-8 text-white/10" size={160} />
          </div>

          <div
            onClick={() => window.open('https://www.ptptn.gov.my/simpan-sspn/', '_blank')}
            className="bg-white rounded-[24px] lg:rounded-[32px] p-5 lg:p-6 natural-shadow border border-sage/5 flex items-center justify-between group cursor-pointer hover:bg-cream/20 transition-colors min-h-[80px]"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 lg:w-12 lg:h-12 bg-cream rounded-2xl flex items-center justify-center text-sage group-hover:text-olive transition-colors">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="font-bold text-bark text-sm lg:text-base">SSPN-i Savings</h4>
                <p className="text-[10px] lg:text-xs text-sage font-medium">{STUDENT_STATUS.ptptn.sspnBalance} total</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-sage group-hover:text-olive group-hover:translate-x-1 transition-all" />
          </div>
        </motion.div>
      </div>

      {/* Financial Quick Access */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <div className="w-1.5 h-1.5 bg-olive rounded-full" />
          <h3 className="text-sm font-black text-sage uppercase tracking-[0.2em]">Financial Quick Access</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => window.open('https://myptptn.ptptn.gov.my/login', '_blank')}
            className="flex items-center justify-between p-5 bg-white border border-sage/10 rounded-[24px] natural-shadow hover:bg-olive hover:text-white transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center text-olive group-hover:bg-white/20 group-hover:text-white transition-all">
                <Wallet size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-black uppercase tracking-tight opacity-60">PTPTN Portal</div>
                <div className="text-sm font-bold">myPTPTN Login</div>
              </div>
            </div>
            <ExternalLink size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={() => window.open('https://www.ptptn.gov.my/simpan-sspn', '_blank')}
            className="flex items-center justify-between p-5 bg-white border border-sage/10 rounded-[24px] natural-shadow hover:bg-clay hover:text-white transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-cream rounded-xl flex items-center justify-center text-clay group-hover:bg-white/20 group-hover:text-white transition-all">
                <TrendingUp size={20} />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-black uppercase tracking-tight opacity-60">Savings Info</div>
                <div className="text-sm font-bold">Simpan SSPN Info</div>
              </div>
            </div>
            <ExternalLink size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </section>

      {/* Events Section */}
      <section className="space-y-5 lg:space-y-6">
        <div className="flex justify-between items-end px-1">
          <div>
            <h3 className="text-lg lg:text-xl font-bold text-bark">Your Campus Schedule</h3>
            <p className="text-[10px] lg:text-xs text-sage mt-1">Don't miss these FTMK milestones.</p>
          </div>
          <button className="text-[9px] lg:text-[10px] font-black text-olive uppercase tracking-[0.15em] hover:opacity-70 transition-opacity min-h-[32px]">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
          {UTEM_HANDBOOK.campusLife?.events.map((event, i) => (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + (i * 0.05) }}
              className="p-5 lg:p-6 bg-white rounded-[24px] lg:rounded-[28px] natural-shadow border border-sage/5 flex gap-4 lg:gap-5 hover:natural-shadow-lg transition-all group"
            >
              <div className="w-14 h-14 lg:w-16 lg:h-16 bg-cream rounded-2xl flex flex-col items-center justify-center text-olive border border-sage/5 group-hover:bg-olive group-hover:text-white transition-all shadow-inner shrink-0">
                <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-tighter">{event.date.split(' ')[0]}</span>
                <span className="text-base lg:text-lg font-black leading-none mt-0.5">{event.date.split(' ')[1].replace(',', '')}</span>
              </div>
              <div className="flex-1 pt-0.5 min-w-0">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-bark leading-tight group-hover:text-olive transition-colors text-sm lg:text-base truncate pr-2">{event.name}</h4>
                  <span className="shrink-0 text-[7px] lg:text-[8px] font-black text-white bg-clay px-2 py-0.5 rounded uppercase tracking-widest">{event.type}</span>
                </div>
                <div className="mt-2.5 flex items-center gap-2 lg:gap-3 text-sage">
                  <div className="flex items-center gap-1 text-[9px] lg:text-[10px] font-bold">
                    <Calendar size={12} />
                    {event.date}
                  </div>
                  <div className="w-1 h-1 bg-sage/30 rounded-full" />
                  <div className="text-[9px] lg:text-[10px] font-bold text-olive truncate">FTMK Audit</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Help Tip - Stacks on mobile */}
      <div className="p-6 bg-olive/5 border border-dashed border-olive/30 rounded-[28px] lg:rounded-[32px] flex flex-col sm:flex-row items-center gap-4 lg:gap-6">
        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-2xl flex items-center justify-center text-olive shadow-sm shrink-0">
          <AlertCircle size={24} />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h4 className="font-bold text-olive text-sm lg:text-base">Disbursement is Approaching</h4>
          <p className="text-[11px] lg:text-xs text-sage leading-relaxed mt-1">
            Update bank details in the <span className="font-bold">SMP Portal</span> to avoid delays.
          </p>
        </div>
        <button className="w-full sm:w-auto px-6 py-3 bg-white border border-olive/10 text-olive text-xs font-bold rounded-xl shadow-sm hover:natural-shadow transition-all min-h-[44px]">
          Update Now
        </button>
      </div>
    </div>
  );
}
