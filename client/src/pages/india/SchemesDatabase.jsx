import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import schemes from '../../data/india/schemes';

const sectorFilters = ['All', 'Employment', 'Health', 'Education', 'Technology', 'Agriculture', 'Banking', 'Sanitation', 'Housing', 'Energy', 'Food Security', 'Governance', 'Identity', 'Industry', 'Women & Child'];
const partyFilters = ['All', 'INC', 'BJP'];

function SchemeCard({ scheme }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="glass rounded-xl overflow-hidden border border-navy-700/30 hover:border-amber-500/20 transition-colors">
        <button onClick={() => setOpen(!open)} className="w-full text-left bg-transparent border-none cursor-pointer p-5">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-sora font-bold text-base text-text-primary">{scheme.name}</h3>
                {scheme.status === 'Active' && (
                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-medium">Active</span>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs">{scheme.year}</span>
                <span className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">{scheme.sector}</span>
                <span className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">{scheme.party}</span>
              </div>
              <p className="text-text-muted text-sm">{scheme.description}</p>
            </div>
            {open ? <ChevronUp size={16} className="text-amber-500 shrink-0 mt-1" /> : <ChevronDown size={16} className="text-text-muted shrink-0 mt-1" />}
          </div>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="px-5 pb-5 pt-0 border-t border-navy-700/20 mt-0 pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-amber-500 font-bold uppercase">Launched By</span>
                    <p className="text-text-primary text-sm mt-1">{scheme.launchedBy}</p>
                  </div>
                  <div>
                    <span className="text-xs text-amber-500 font-bold uppercase">Target</span>
                    <p className="text-text-primary text-sm mt-1">{scheme.targetBeneficiaries}</p>
                  </div>
                  <div>
                    <span className="text-xs text-emerald-400 font-bold uppercase">Impact</span>
                    <p className="text-text-muted text-sm mt-1">{scheme.impact}</p>
                  </div>
                  <div>
                    <span className="text-xs text-red-400 font-bold uppercase">Criticism</span>
                    <p className="text-text-muted text-sm mt-1">{scheme.criticism}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function SchemesDatabase() {
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [partyFilter, setPartyFilter] = useState('All');

  const filtered = useMemo(() => {
    return schemes.filter(s => {
      const matchSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
      const matchSector = sectorFilter === 'All' || s.sector === sectorFilter;
      const matchParty = partyFilter === 'All' || s.party === partyFilter;
      return matchSearch && matchSector && matchParty;
    });
  }, [search, sectorFilter, partyFilter]);

  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { label: 'Government Schemes' }]} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={24} className="text-amber-500" />
            <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary">
              Government <span className="gradient-amber-text">Schemes</span>
            </h1>
          </div>
          <p className="text-text-muted text-lg">Every major scheme — who launched it, what it does, and what critics say.</p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input type="text" placeholder="Search schemes..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-navy-800/60 border border-navy-700/40 text-text-primary text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-amber-500/40" />
          </div>
          <div className="flex gap-2">
            {partyFilters.map(p => (
              <button key={p} onClick={() => setPartyFilter(p)}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  partyFilter === p ? 'bg-amber-500 text-navy-900 border-amber-500' : 'bg-transparent text-text-muted border-navy-700/40'
                }`}>{p === 'All' ? 'All Parties' : p}</button>
            ))}
          </div>
        </div>

        {/* Sector pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {sectorFilters.map(s => (
            <button key={s} onClick={() => setSectorFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                sectorFilter === s ? 'bg-amber-500 text-navy-900 border-amber-500' : 'bg-transparent text-text-muted border-navy-700/40 hover:border-amber-500/40'
              }`}>{s}</button>
          ))}
        </div>

        {/* Scheme cards */}
        <div className="space-y-4">
          {filtered.map(scheme => <SchemeCard key={scheme.id} scheme={scheme} />)}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-muted">No schemes match your filters.</div>
        )}
      </div>
    </PageWrapper>
  );
}
