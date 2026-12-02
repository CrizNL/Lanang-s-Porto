import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  Cell,
} from "recharts";
import {
  ShieldAlert,
  CheckCircle2,
  Database,
  FileCheck2,
  Users,
  Cpu,
  TrendingUp,
  Lock,
} from "lucide-react";

const slikExposureData = [
  { name: "Banks", limit: 120, outstanding: 64 },
  { name: "BPR", limit: 35, outstanding: 18 },
  { name: "Fintech", limit: 22, outstanding: 19 },
  { name: "Leasing", limit: 85, outstanding: 42 },
];

const biTrendData = [
  { period: "Q1", sla: 94, accuracy: 96 },
  { period: "Q2", sla: 96, accuracy: 97 },
  { period: "Q3", sla: 97, accuracy: 98 },
  { period: "Q4", sla: 98, accuracy: 99 },
];

const vendorFulfillmentData = [
  { name: "Screening", count: 84 },
  { name: "Verified", count: 72 },
  { name: "Placed", count: 65 },
  { name: "Active", count: 63 },
];

export function CaseStudySlide({ slideKey, compact = false }) {
  const pad = compact ? "p-3 sm:p-4" : "p-5 sm:p-7";

  switch (slideKey) {
    case "slik-exposure":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              SLIK OJK · 4-Institution Debt Exposure (IDR Millions)
            </span>
            <span className="px-2 py-0.5 rounded bg-tertiary/15 border border-tertiary/30 text-tertiary text-[10px] font-mono">
              COL-1 Check
            </span>
          </div>
          <div className="w-full flex-1 min-h-[120px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={slikExposureData} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#8e9192" fontSize={11} tickLine={false} />
                <YAxis stroke="#8e9192" fontSize={10} tickLine={false} />
                {!compact && (
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#191c1e",
                      border: "1px solid rgba(60,221,199,0.3)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                )}
                <Bar dataKey="limit" name="Active Limit" fill="#3131c0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="outstanding" name="Outstanding" fill="#3cddc7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-[10px] sm:text-xs font-mono">
            <div className="text-on-surface-variant">
              Total Limit: <span className="text-on-surface font-bold">262M</span>
            </div>
            <div className="text-on-surface-variant">
              Outstanding: <span className="text-tertiary font-bold">143M</span>
            </div>
            <div className="text-right text-secondary font-semibold">DTI: 54.5%</div>
          </div>
        </div>
      );

    case "slik-identity":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              Identity Consistency &amp; Historical Delta Matrix
            </span>
            <ShieldAlert className="w-4 h-4 text-secondary" />
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            {[
              { field: "Full Name & NIK", status: "100% Match", ok: true },
              { field: "Date of Birth", status: "Verified KTP", ok: true },
              { field: "Address History", status: "1 Change Logged", ok: true },
              { field: "Fictitious Facility", status: "0 Anomaly", ok: true },
            ].map((row) => (
              <div
                key={row.field}
                className="rounded-lg bg-surface-container/70 border border-white/10 p-2.5 flex flex-col gap-1"
              >
                <span className="text-[10px] font-mono text-on-surface-variant">{row.field}</span>
                <span className="text-xs sm:text-sm font-bold text-tertiary flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  {row.status}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[10px] sm:text-xs text-on-surface-variant font-mono border-t border-white/10 pt-2">
            Checks: Disputed Collateral · Write Off Logs · Identity Spoofing
          </div>
        </div>
      );

    case "slik-inquiry":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-secondary uppercase tracking-wider">
              Inquiry Velocity &amp; Over Borrowing Signal
            </span>
            <span className="text-[10px] font-mono text-tertiary">30-Day Window</span>
          </div>
          <div className="space-y-2.5 my-auto">
            {[
              { label: "Short Term Credit Inquiries", pct: 28, tag: "Normal", color: "bg-tertiary" },
              { label: "P2P / Fintech Stacking Signal", pct: 18, tag: "Low Risk", color: "bg-secondary" },
              { label: "Write Off / Bad Debt History", pct: 0, tag: "Clean", color: "bg-emerald-400" },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-on-surface">{item.label}</span>
                  <span className="text-tertiary font-mono">{item.tag}</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${Math.max(item.pct, 6)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Decision Output: Risk Tier &amp; Liquidity Stress Assessment
          </div>
        </div>
      );

    case "uw-verification":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              Third Party Applicant Verification Checklist
            </span>
            <FileCheck2 className="w-4 h-4 text-tertiary" />
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            {["Phone No.", "Residence", "Office Loc.", "Selfie Photo", "NPWP Tax ID", "Signature"].map((item) => (
              <div
                key={item}
                className="rounded-lg bg-surface-container/75 border border-tertiary/20 px-2 py-2.5 flex flex-col items-center justify-center text-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-tertiary" />
                <span className="text-[10px] sm:text-xs font-medium text-on-surface">{item}</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Accountability Audit · Complete Document Traceability
          </div>
        </div>
      );

    case "uw-limit":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-secondary uppercase tracking-wider">
              Business Judgment &amp; Limit Structuring Matrix
            </span>
            <span className="text-[10px] font-mono text-tertiary">BSDP Lv 1-3</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            <div className="rounded-xl bg-surface-container/80 border border-white/10 p-3">
              <div className="text-[10px] text-on-surface-variant uppercase font-mono">Financial Capacity</div>
              <div className="text-sm sm:text-base font-bold text-on-surface mt-1">Income &amp; Cashflow</div>
              <div className="text-[11px] text-tertiary mt-1">Statement Ratio Check</div>
            </div>
            <div className="rounded-xl bg-surface-container/80 border border-tertiary/30 p-3">
              <div className="text-[10px] text-tertiary uppercase font-mono">Final Judgment</div>
              <div className="text-sm sm:text-base font-bold text-on-surface mt-1">Approved Limit</div>
              <div className="text-[11px] text-secondary mt-1">Aligned w/ Risk Appetite</div>
            </div>
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Balancing Approval Growth with NPL Risk Mitigation
          </div>
        </div>
      );

    case "uw-escalation":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              Cross Functional Credit Ops &amp; Annual Scoring
            </span>
            <TrendingUp className="w-4 h-4 text-tertiary" />
          </div>
          <div className="flex flex-col gap-2 my-auto">
            {[
              { step: "Priority Customer CMO Sync", detail: "Expedited SLA Review" },
              { step: "Collection Escalation Letter", detail: "Bad Credit History Flagged" },
              { step: "Peak Load & Annual Scoring", detail: "Data Entry · Pre Screening · Limit Maint." },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between rounded-lg bg-surface-container/70 border border-white/10 px-3 py-2"
              >
                <span className="text-[11px] sm:text-xs font-semibold text-on-surface">{row.step}</span>
                <span className="text-[10px] font-mono text-tertiary">{row.detail}</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            SLA Compliance &amp; Early Fraud Detection
          </div>
        </div>
      );

    case "bi-kpi":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              Power BI &amp; Looker · SLA &amp; Accuracy Trend (%)
            </span>
            <span className="text-[10px] font-mono text-secondary">BNSP SKM/2024</span>
          </div>
          <div className="w-full flex-1 min-h-[120px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={biTrendData} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                <XAxis dataKey="period" stroke="#8e9192" fontSize={11} tickLine={false} />
                <YAxis domain={[90, 100]} stroke="#8e9192" fontSize={10} tickLine={false} />
                {!compact && (
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#191c1e",
                      border: "1px solid rgba(192,193,255,0.3)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                )}
                <Area type="monotone" dataKey="accuracy" stroke="#3cddc7" fill="#3cddc7" fillOpacity={0.18} strokeWidth={2} />
                <Area type="monotone" dataKey="sla" stroke="#c0c1ff" fill="#c0c1ff" fillOpacity={0.12} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10 flex justify-between">
            <span>Tools: Power BI · Looker</span>
            <span className="text-tertiary">Portfolio KPI Telemetry</span>
          </div>
        </div>
      );

    case "bi-sql":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-secondary uppercase tracking-wider">
              SQL Querying &amp; Python (NumPy / SciPy) Layer
            </span>
            <Database className="w-4 h-4 text-secondary" />
          </div>
          <pre className="my-auto rounded-xl bg-black/60 border border-white/10 p-3 text-[10px] sm:text-xs font-mono text-tertiary overflow-x-auto leading-relaxed">
{`SELECT segment, COUNT(*) AS accounts,
       ROUND(AVG(utilization_pct), 2) AS avg_util
FROM credit_exposure_summary
WHERE collectibility = 'COL_1'
GROUP BY segment
ORDER BY avg_util DESC;`}
          </pre>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            PostgreSQL · MySQL · Python NumPy &amp; SciPy
          </div>
        </div>
      );

    case "bi-excel":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              Advanced Excel · Pivot &amp; Variance Modeling
            </span>
            <span className="text-[10px] font-mono text-tertiary">Pivot BI</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto text-center">
            {[
              { k: "XLOOKUP / INDEX", v: "Cross Sheet" },
              { k: "Pivot Dashboards", v: "Dynamic KPI" },
              { k: "Exposure Calc", v: "Multi Bank" },
            ].map((c) => (
              <div key={c.k} className="rounded-lg bg-surface-container/75 border border-white/10 p-2.5">
                <div className="text-[10px] font-mono text-tertiary">{c.v}</div>
                <div className="text-[11px] font-semibold text-on-surface mt-1">{c.k}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Automated Financial &amp; Operational Reconciliation
          </div>
        </div>
      );

    case "gov-sop":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              Core Banking Data Maintenance (SOP 100%)
            </span>
            <Lock className="w-4 h-4 text-tertiary" />
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            {[
              { step: "01", title: "By Request App", sub: "Ticket Intake" },
              { step: "02", title: "Direct Verify", sub: "Customer Auth" },
              { step: "03", title: "Core Update", sub: "Zero Breach" },
            ].map((s) => (
              <div key={s.step} className="rounded-xl bg-surface-container/75 border border-white/10 p-2.5">
                <span className="text-[10px] font-mono text-tertiary font-bold">{s.step}</span>
                <div className="text-xs font-bold text-on-surface mt-1">{s.title}</div>
                <div className="text-[10px] text-on-surface-variant">{s.sub}</div>
              </div>
            ))}
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            BRI Banking Data Governance · Confidentiality Enforced
          </div>
        </div>
      );

    case "gov-cards":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-secondary uppercase tracking-wider">
              Credit Card Closure &amp; Reissuance Workflow
            </span>
            <span className="text-[10px] font-mono text-tertiary">Core System</span>
          </div>
          <div className="space-y-2 my-auto">
            <div className="rounded-lg bg-surface-container/80 border border-white/10 p-2.5 flex justify-between items-center">
              <span className="text-xs font-semibold text-on-surface">Facility Closure Execution</span>
              <span className="text-[10px] font-mono text-tertiary">SOP Verified</span>
            </div>
            <div className="rounded-lg bg-surface-container/80 border border-white/10 p-2.5 flex justify-between items-center">
              <span className="text-xs font-semibold text-on-surface">New Card Issuance &amp; Reporting</span>
              <span className="text-[10px] font-mono text-secondary">Cross Team Sync</span>
            </div>
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Accurate Lifecycle Tracking &amp; Operational Reporting
          </div>
        </div>
      );

    case "ven-sla":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              PT Indium Dinamika / CIMB Niaga · Staffing Funnel
            </span>
            <Users className="w-4 h-4 text-tertiary" />
          </div>
          <div className="w-full flex-1 min-h-[120px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={vendorFulfillmentData} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#8e9192" fontSize={11} tickLine={false} />
                <YAxis stroke="#8e9192" fontSize={10} tickLine={false} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {vendorFulfillmentData.map((_, i) => (
                    <Cell key={i} fill={i % 2 === 0 ? "#c0c1ff" : "#3cddc7"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Outsourced Workforce Database &amp; Vendor Coordination
          </div>
        </div>
      );

    case "ven-attendance":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-secondary uppercase tracking-wider">
              Attendance, Absenteeism &amp; HR Archiving
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            <div className="rounded-xl bg-surface-container/75 border border-white/10 p-3">
              <div className="text-[10px] font-mono text-tertiary">HR Admin</div>
              <div className="text-xs sm:text-sm font-bold text-on-surface mt-1">Attendance &amp; Payroll Logs</div>
            </div>
            <div className="rounded-xl bg-surface-container/75 border border-white/10 p-3">
              <div className="text-[10px] font-mono text-secondary">Compliance</div>
              <div className="text-xs sm:text-sm font-bold text-on-surface mt-1">Structured Employee Files</div>
            </div>
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Timely Staffing Fulfillment &amp; Audit Ready Records
          </div>
        </div>
      );

    case "stem-bpptkg":
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-tertiary uppercase tracking-wider">
              BPPTKG · Geological Research DB &amp; Network Support
            </span>
            <Database className="w-4 h-4 text-tertiary" />
          </div>
          <div className="space-y-2 my-auto">
            <div className="rounded-lg bg-surface-container/75 border border-white/10 p-2.5 text-xs text-on-surface flex justify-between">
              <span>Field Research Data Verification</span>
              <span className="text-tertiary font-mono">100% Archived</span>
            </div>
            <div className="rounded-lg bg-surface-container/75 border border-white/10 p-2.5 text-xs text-on-surface flex justify-between">
              <span>Internal Network &amp; DB Maintenance</span>
              <span className="text-secondary font-mono">IT Ops</span>
            </div>
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Balai Penyelidikan Teknologi Kebencanaan Geologi
          </div>
        </div>
      );

    case "stem-robotics":
    default:
      return (
        <div className={`w-full h-full flex flex-col justify-between bg-[#0c1113] ${pad}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] sm:text-xs text-secondary uppercase tracking-wider">
              Creative Kids · Algorithms &amp; Robotics Capstone
            </span>
            <Cpu className="w-4 h-4 text-secondary" />
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            <div className="rounded-xl bg-surface-container/75 border border-white/10 p-3">
              <div className="text-[10px] font-mono text-tertiary">Curriculum</div>
              <div className="text-xs sm:text-sm font-bold text-on-surface mt-1">Age Adapted Modules</div>
            </div>
            <div className="rounded-xl bg-surface-container/75 border border-white/10 p-3">
              <div className="text-[10px] font-mono text-secondary">Outcome</div>
              <div className="text-xs sm:text-sm font-bold text-on-surface mt-1">Interactive Capstone</div>
            </div>
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-on-surface-variant pt-2 border-t border-white/10">
            Project Based STEM Mentorship &amp; Logic Building
          </div>
        </div>
      );
  }
}

export function CardVisualSlider({ slides, interval = 3600 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, interval);
    return () => clearInterval(timer);
  }, [slides, interval]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[index].key}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <CaseStudySlide slideKey={slides[index].key} compact />
        </motion.div>
      </AnimatePresence>
      {slides.length > 1 && (
        <div className="absolute top-3 left-3 z-20 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
          {slides.map((s, idx) => (
            <span
              key={s.key}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === index ? "w-4 bg-tertiary" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
