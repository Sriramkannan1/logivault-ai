import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  FileText,
  Database,
  Mic,
  Activity,
  Gamepad2,
  PenTool,
  CheckCircle2,
  Wifi,
  Shield,
  ArrowRight,
} from 'lucide-react';

interface CapabilityItem {
  num: string;
  id: string;
  title: string;
  description: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    num: '01',
    id: 'document-intelligence',
    title: 'Document Intelligence',
    description:
      'Transforms internal company documents, policies, and SOPs into structured, domain-adapted intelligence.',
  },
  {
    num: '02',
    id: 'private-rag',
    title: 'Private Knowledge Retrieval',
    description:
      'Local-first semantic search and retrieval-augmented generation that keeps sensitive knowledge completely private.',
  },
  {
    num: '03',
    id: 'voice-agent',
    title: 'Voice & Desktop Automation',
    description:
      'Offline-first voice command execution and desktop workflow automation with zero cloud latency.',
  },
  {
    num: '04',
    id: 'ml-ops',
    title: 'ML Model Optimization',
    description:
      'Automated experiment tracking, hyperparameter sweeps, and best-model selection across training runs.',
  },
  {
    num: '05',
    id: 'mobile-control',
    title: 'Mobile-to-System Control',
    description:
      'Low-latency wireless control turning any smartphone into a responsive, real-time input controller.',
  },
  {
    num: '06',
    id: 'lan-whiteboard',
    title: 'Connected Canvas & LAN Sync',
    description:
      'Real-time collaborative whiteboard synchronized over local LAN between mobile devices and desktop displays.',
  },
];

function CapabilityPreview({ id }: { id: string }) {
  switch (id) {
    case 'document-intelligence':
      return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-lg p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-company-dark">
              <FileText size={14} className="text-company-purple" />
              <span>Enterprise Policy Ingestion</span>
            </div>
            <span className="text-[11px] font-medium text-company-purple bg-company-purple/10 px-2.5 py-0.5 rounded-full">
              7-Stage Extraction
            </span>
          </div>
          <div className="space-y-2">
            {[
              'Compliance & SOP Knowledge Units',
              'Evidence-Grounded Q&A Synthesis',
              'Domain-Adapted Instruction Pairs',
            ].map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + idx * 0.1 }}
                className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100 text-xs"
              >
                <span className="text-gray-700 font-medium">{item}</span>
                <CheckCircle2 size={14} className="text-company-purple shrink-0" />
              </motion.div>
            ))}
          </div>
        </div>
      );

    case 'private-rag':
      return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-lg p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-company-dark">
              <Database size={14} className="text-company-purple" />
              <span>Local Vector Index</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              <Shield size={11} /> Air-Gapped
            </span>
          </div>
          <div className="p-3 rounded-xl bg-company-purple/[0.04] border border-company-purple/15 text-xs text-company-dark">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-company-purple mb-1">
              Semantic Query
            </div>
            &ldquo;Summarize Q4 security audit controls across internal docs&rdquo;
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-[11px]">
            <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-gray-400">Retrieved Chunks</div>
              <div className="font-bold text-company-dark text-sm mt-0.5">14 Verified</div>
            </div>
            <div className="p-2.5 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-gray-400">Citation Match</div>
              <div className="font-bold text-company-purple text-sm mt-0.5">99.2%</div>
            </div>
          </div>
        </div>
      );

    case 'voice-agent':
      return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-lg p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-company-dark">
              <Mic size={14} className="text-company-purple" />
              <span>Offline Voice Engine</span>
            </div>
            <span className="text-[11px] font-medium text-company-purple bg-company-purple/10 px-2.5 py-0.5 rounded-full">
              Local Desktop
            </span>
          </div>
          <div className="flex items-center justify-center gap-1.5 h-12 bg-gray-50 rounded-xl border border-gray-100 px-4">
            {[28, 52, 80, 44, 92, 60, 74, 38, 66, 48, 30].map((height, idx) => (
              <motion.span
                key={idx}
                animate={{ scaleY: [0.4, 1, 0.5] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.1,
                  delay: idx * 0.08,
                  ease: 'easeInOut',
                }}
                style={{ height: `${height}%` }}
                className="w-1.5 rounded-full bg-company-purple/80 origin-center"
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
            <span>&ldquo;Open workspace &amp; run diagnostics&rdquo;</span>
            <span className="text-[11px] font-semibold text-company-purple">Executed</span>
          </div>
        </div>
      );

    case 'ml-ops':
      return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-lg p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-company-dark">
              <Activity size={14} className="text-company-purple" />
              <span>Experiment Leaderboard</span>
            </div>
            <span className="text-[11px] font-medium text-company-purple bg-company-purple/10 px-2.5 py-0.5 rounded-full">
              Best Model Selected
            </span>
          </div>
          <div className="space-y-2 text-xs">
            {[
              { run: 'Run #14 · Gradient Boost', score: '97.8%', best: true },
              { run: 'Run #12 · Random Forest', score: '94.1%', best: false },
              { run: 'Run #09 · Ridge Classifier', score: '89.6%', best: false },
            ].map((row) => (
              <div
                key={row.run}
                className={`flex items-center justify-between p-2.5 rounded-xl border ${
                  row.best
                    ? 'bg-company-purple/[0.06] border-company-purple/30 text-company-dark font-semibold'
                    : 'bg-gray-50 border-gray-100 text-gray-600'
                }`}
              >
                <span>{row.run}</span>
                <span className={row.best ? 'text-company-purple font-bold' : ''}>{row.score}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'mobile-control':
      return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-lg p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-company-dark">
              <Gamepad2 size={14} className="text-company-purple" />
              <span>Wireless Input Bridge</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              <Wifi size={11} /> 4ms Latency
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 pt-1 text-center text-xs">
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-[10px] text-gray-400 uppercase">Axis X/Y</div>
              <div className="font-bold text-company-dark mt-1">0.98 / -0.12</div>
            </div>
            <div className="p-3 rounded-xl bg-company-purple/10 border border-company-purple/20">
              <div className="text-[10px] text-company-purple uppercase">Input State</div>
              <div className="font-bold text-company-purple mt-1">Active</div>
            </div>
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="text-[10px] text-gray-400 uppercase">Transport</div>
              <div className="font-bold text-company-dark mt-1">WebSocket</div>
            </div>
          </div>
        </div>
      );

    case 'lan-whiteboard':
    default:
      return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-lg p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-company-dark">
              <PenTool size={14} className="text-company-purple" />
              <span>LAN Canvas Sync</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-company-purple bg-company-purple/10 px-2.5 py-0.5 rounded-full">
              <Wifi size={11} /> 2 Devices Paired
            </span>
          </div>
          <div className="h-24 rounded-xl bg-gray-50 border border-dashed border-company-purple/25 flex items-center justify-center relative overflow-hidden">
            <svg viewBox="0 0 260 80" className="w-full h-full px-4">
              <motion.path
                d="M 15 55 Q 65 10, 125 45 T 240 25"
                fill="none"
                stroke="#6D28D9"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1 }}
              />
            </svg>
          </div>
        </div>
      );
  }
}

export default function CapabilitiesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CAPABILITIES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="w-full max-w-6xl mx-auto min-h-[calc(100vh-7rem)] flex flex-col justify-center py-24 md:py-32 text-left"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Centered Header Row */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 gap-5">
        <div>
          <h2 className="text-3xl sm:text-5xl font-display text-company-dark tracking-tight mb-4">
            Intelligence, built around you.
          </h2>
          <p className="text-sm sm:text-base text-company-muted font-light leading-relaxed max-w-2xl mx-auto">
            Domain-adapted AI, private local knowledge, voice automation, and connected device ecosystems engineered to work seamlessly together.
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white border border-gray-200 hover:border-company-purple/40 text-xs sm:text-sm font-medium text-company-dark hover:text-company-purple shadow-sm transition-all"
        >
          <span>Explore Ecosystem</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Desktop Horizontal Expanding Accordion */}
      <div className="hidden md:flex h-[470px] rounded-3xl border border-gray-200/90 bg-white/80 backdrop-blur-md overflow-hidden shadow-sm">
        {CAPABILITIES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.div
              key={item.id}
              layout
              onClick={() => setActiveIndex(idx)}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex flex-col justify-between cursor-pointer overflow-hidden border-r last:border-r-0 border-gray-200/80 transition-colors duration-300 ${
                isActive
                  ? 'flex-[5] bg-gradient-to-br from-white via-white to-company-purple/[0.04] p-8 lg:p-10'
                  : 'flex-[0.65] min-w-[68px] bg-white hover:bg-company-purple/[0.02] py-7 px-3 items-center'
              }`}
            >
              {isActive ? (
                <>
                  <motion.div
                    key={`header-${item.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.1 }}
                    className="max-w-lg"
                  >
                    <div className="text-xs font-mono text-gray-400 mb-3">{item.num}</div>
                    <h3 className="text-2xl lg:text-3xl font-display text-company-dark mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-company-muted font-light leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>

                  <motion.div
                    key={`preview-${item.id}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6"
                  >
                    <CapabilityPreview id={item.id} />
                  </motion.div>
                </>
              ) : (
                <>
                  <span className="text-xs font-mono text-gray-400">{item.num}</span>
                  <div className="flex flex-col items-center gap-3">
                    <span
                      className="text-xs font-medium text-company-dark whitespace-nowrap tracking-wide"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      {item.title}
                    </span>
                    <Plus size={14} className="text-gray-400" />
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Vertical Accordion */}
      <div className="md:hidden space-y-3">
        {CAPABILITIES.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isActive
                  ? 'border-company-purple/30 bg-white shadow-md p-5'
                  : 'border-gray-200 bg-white/80 p-4'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-gray-400">{item.num}</span>
                  <h3 className="text-base font-semibold text-company-dark">{item.title}</h3>
                </div>
                <Plus
                  size={16}
                  className={`text-gray-400 transition-transform ${isActive ? 'rotate-45 text-company-purple' : ''}`}
                />
              </div>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="pt-3 space-y-4 overflow-hidden"
                  >
                    <p className="text-xs text-company-muted font-light leading-relaxed">
                      {item.description}
                    </p>
                    <CapabilityPreview id={item.id} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
