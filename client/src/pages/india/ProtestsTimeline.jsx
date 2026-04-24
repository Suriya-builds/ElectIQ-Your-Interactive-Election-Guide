import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Megaphone, X, CheckCircle, Clock, AlertTriangle, MessageCircle } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import protests from '../../data/india/protests';
import { useChatContext } from '../../context/ChatContext';

const categoryFilters = ['All', 'Anti-Government', 'Social Justice', 'Environmental', 'Farmers', 'Constitutional Rights'];
const outcomeColors = { 'Demands Met': 'text-emerald-400 bg-emerald-500/10', 'Partially Met': 'text-amber-500 bg-amber-500/10', 'Ongoing': 'text-sky-400 bg-sky-500/10' };
const outcomeIcons = { 'Demands Met': CheckCircle, 'Partially Met': Clock, 'Ongoing': AlertTriangle };

function ProtestModal({ protest, onClose }) {
  const { prefillAndOpen } = useChatContext();
  if (!protest) return null;
  const OutcomeIcon = outcomeIcons[protest.outcome] || Clock;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}>
      <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }}
        className="glass rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto border border-navy-700/50"
        onClick={e => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-sora font-bold text-xl text-text-primary">{protest.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-amber-500 text-sm">{protest.year}</span>
                <span className="text-text-muted text-sm">• {protest.location}</span>
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-navy-800/80 rounded-lg cursor-pointer bg-transparent border-none text-text-muted"><X size={20} /></button>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs">{protest.category}</span>
            <span className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">{protest.scale}</span>
            <span className={`px-2 py-0.5 rounded-full text-xs flex items-center gap-1 ${outcomeColors[protest.outcome] || ''}`}>
              <OutcomeIcon size={10} /> {protest.outcome}
            </span>
          </div>

          <div className="mb-4">
            <span className="text-xs text-text-muted font-medium uppercase">Led By</span>
            <p className="text-text-primary text-sm mt-1">{protest.ledBy}</p>
          </div>

          <div className="mb-4">
            <span className="text-xs text-text-muted font-medium uppercase">Core Demand</span>
            <p className="text-text-primary text-sm mt-1">{protest.coreDemand}</p>
          </div>

          <div className="mb-4">
            <span className="text-xs text-text-muted font-medium uppercase">Background</span>
            <p className="text-text-muted text-sm mt-1 leading-relaxed">{protest.background}</p>
          </div>

          <div className="mb-4">
            <span className="text-xs text-text-muted font-medium uppercase">Key Events</span>
            <div className="relative border-l-2 border-navy-700/40 ml-2 mt-2">
              {protest.events?.map((ev, i) => (
                <div key={i} className="relative pl-5 pb-3">
                  <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-amber-500" />
                  <p className="text-text-primary text-sm">{ev}</p>
                </div>
              ))}
            </div>
          </div>

          {protest.howItChangedIndia && (
            <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/15 mb-4">
              <span className="text-xs text-amber-500 font-bold">🔥 HOW IT CHANGED INDIA</span>
              <p className="text-text-muted text-sm mt-1">{protest.howItChangedIndia}</p>
            </div>
          )}

          <button
            onClick={() => { onClose(); prefillAndOpen(`Tell me about the ${protest.name} in India — what happened and why it matters`); }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 text-amber-500 text-xs font-medium border border-amber-500/20 hover:bg-amber-500/20 transition-colors cursor-pointer"
          >
            <MessageCircle size={12} /> Ask Vox about this
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProtestsTimeline() {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedProtest, setSelectedProtest] = useState(null);

  const filtered = useMemo(() => {
    if (categoryFilter === 'All') return protests;
    return protests.filter(p => p.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { label: 'Movements & Protests' }]} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Megaphone size={24} className="text-amber-500" />
            <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary">
              When India <span className="gradient-amber-text">Spoke Up</span>
            </h1>
          </div>
          <p className="text-text-muted text-lg">Major protests and movements that changed India's political landscape.</p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categoryFilters.map(c => (
            <button key={c} onClick={() => setCategoryFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                categoryFilter === c ? 'bg-amber-500 text-navy-900 border-amber-500' : 'bg-transparent text-text-muted border-navy-700/40 hover:border-amber-500/40'
              }`}>{c}</button>
          ))}
        </div>

        {/* Protest Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((protest, i) => {
            const OutcomeIcon = outcomeIcons[protest.outcome] || Clock;
            return (
              <motion.div key={protest.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <button onClick={() => setSelectedProtest(protest)}
                  className="w-full text-left bg-transparent border-none cursor-pointer p-0">
                  <div className="glass rounded-xl p-5 h-full border border-navy-700/30 hover:border-amber-500/30 transition-all group">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-sora font-extrabold text-lg text-amber-500">{protest.year}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs flex items-center gap-1 ${outcomeColors[protest.outcome] || ''}`}>
                        <OutcomeIcon size={10} /> {protest.outcome}
                      </span>
                    </div>
                    <h3 className="font-sora font-bold text-base text-text-primary group-hover:text-amber-500 transition-colors mb-1">{protest.name}</h3>
                    <p className="text-text-muted text-xs mb-2">{protest.coreDemand}</p>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">{protest.category}</span>
                      <span className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">{protest.location}</span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProtest && <ProtestModal protest={selectedProtest} onClose={() => setSelectedProtest(null)} />}
      </AnimatePresence>
    </PageWrapper>
  );
}
