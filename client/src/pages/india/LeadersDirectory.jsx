import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MessageCircle } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import leaders from '../../data/india/leaders';
import { useChatContext } from '../../context/ChatContext';

const eraFilters = ['All', 'Pre-1947', '1947–1980', '1980–2000', '2000–Present'];

function LeaderModal({ leader, onClose }) {
  const { prefillAndOpen } = useChatContext();
  if (!leader) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}>
      <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }}
        className="glass rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto border border-navy-700/50"
        onClick={e => e.stopPropagation()}>
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-bold"
                style={{ backgroundColor: leader.partyColor + '20', color: leader.partyColor }}>
                {leader.name.charAt(0)}
              </div>
              <div>
                <h2 className="font-sora font-bold text-xl text-text-primary">{leader.name}</h2>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: leader.partyColor + '20', color: leader.partyColor }}>{leader.party}</span>
                  <span className="text-text-muted text-xs">{leader.role} • {leader.state}</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-navy-800/80 rounded-lg cursor-pointer bg-transparent border-none text-text-muted">
              <X size={20} />
            </button>
          </div>

          <p className="text-text-muted text-sm leading-relaxed mb-4">{leader.bio}</p>
          {leader.quote && (
            <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/15 mb-5 italic text-sm text-amber-500/80">
              {leader.quote}
            </div>
          )}

          {/* Career Timeline */}
          <h3 className="font-sora font-bold text-sm text-text-primary mb-3 uppercase tracking-wider">Career Timeline</h3>
          <div className="relative border-l-2 border-navy-700/40 ml-2 mb-5">
            {leader.careerTimeline?.map((ct, i) => (
              <div key={i} className="relative pl-6 pb-3">
                <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-xs text-amber-500 font-medium">{ct.year}</span>
                <p className="text-text-primary text-sm">{ct.event}</p>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <h3 className="font-sora font-bold text-sm text-text-primary mb-2 uppercase tracking-wider">Key Achievements</h3>
          <ul className="space-y-1.5 mb-5">
            {leader.achievements?.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                <span className="text-emerald-400 mt-0.5">✓</span> {a}
              </li>
            ))}
          </ul>

          {/* Controversies */}
          {leader.controversies?.length > 0 && (
            <>
              <h3 className="font-sora font-bold text-sm text-text-primary mb-2 uppercase tracking-wider">Controversies</h3>
              <ul className="space-y-1.5 mb-5">
                {leader.controversies?.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                    <span className="text-red-400 mt-0.5">⚠</span> {c}
                  </li>
                ))}
              </ul>
            </>
          )}

          <button
            onClick={() => { onClose(); prefillAndOpen(`Tell me about ${leader.name}'s political career and contributions to India`); }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 text-amber-500 text-xs font-medium border border-amber-500/20 hover:bg-amber-500/20 transition-colors cursor-pointer"
          >
            <MessageCircle size={12} /> Ask Vox about {leader.name.split(' ')[0]}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function LeadersDirectory() {
  const [search, setSearch] = useState('');
  const [eraFilter, setEraFilter] = useState('All');
  const [selectedLeader, setSelectedLeader] = useState(null);

  const filtered = useMemo(() => {
    return leaders.filter(l => {
      const matchSearch = !search || l.name.toLowerCase().includes(search.toLowerCase()) || l.party.toLowerCase().includes(search.toLowerCase());
      const matchEra = eraFilter === 'All' || l.era === eraFilter;
      return matchSearch && matchEra;
    });
  }, [search, eraFilter]);

  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { label: 'Leaders' }]} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary mb-3">
            Leaders of <span className="gradient-amber-text">India</span>
          </h1>
          <p className="text-text-muted text-lg">The people who shaped — and are shaping — India's political destiny.</p>
        </motion.div>

        {/* Search & Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input type="text" placeholder="Search leaders..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-navy-800/60 border border-navy-700/40 text-text-primary text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-amber-500/40" />
          </div>
          <div className="flex flex-wrap gap-2">
            {eraFilters.map(e => (
              <button key={e} onClick={() => setEraFilter(e)}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  eraFilter === e ? 'bg-amber-500 text-navy-900 border-amber-500' : 'bg-transparent text-text-muted border-navy-700/40 hover:border-amber-500/40'
                }`}>{e}</button>
            ))}
          </div>
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((leader, i) => (
            <motion.div key={leader.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <button onClick={() => setSelectedLeader(leader)}
                className="w-full text-left bg-transparent border-none cursor-pointer p-0">
                <div className="glass rounded-xl p-4 h-full border border-navy-700/30 hover:border-amber-500/30 transition-all text-center group">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-xl font-bold mb-3"
                    style={{ backgroundColor: leader.partyColor + '20', color: leader.partyColor }}>
                    {leader.name.charAt(0)}
                  </div>
                  <h3 className="font-sora font-bold text-sm text-text-primary group-hover:text-amber-500 transition-colors">{leader.name}</h3>
                  <span className="text-text-muted text-xs">{leader.role}</span>
                  <div className="mt-2">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ backgroundColor: leader.partyColor + '20', color: leader.partyColor }}>{leader.party}</span>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-muted">No leaders match your search.</div>
        )}
      </div>

      <AnimatePresence>
        {selectedLeader && <LeaderModal leader={selectedLeader} onClose={() => setSelectedLeader(null)} />}
      </AnimatePresence>
    </PageWrapper>
  );
}
