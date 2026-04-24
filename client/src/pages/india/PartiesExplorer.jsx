import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import parties from '../../data/india/parties';

const typeFilters = ['All', 'National', 'State'];
const allianceFilters = ['All', 'NDA', 'INDIA Alliance', 'Left Front', 'MVA', 'None'];

export default function PartiesExplorer() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [allianceFilter, setAllianceFilter] = useState('All');

  const filtered = useMemo(() => {
    return parties.filter(p => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.shortName.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'All' || p.type === typeFilter;
      const matchAlliance = allianceFilter === 'All' || (p.alliance && p.alliance.includes(allianceFilter));
      return matchSearch && matchType && matchAlliance;
    });
  }, [search, typeFilter, allianceFilter]);

  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { label: 'Political Parties' }]} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary mb-3">
            Political <span className="gradient-amber-text">Parties</span>
          </h1>
          <p className="text-text-muted text-lg">Every major party — what they stand for, what they've done, and what they haven't.</p>
        </motion.div>

        {/* Search & Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search parties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-navy-800/60 border border-navy-700/40 text-text-primary text-sm placeholder:text-text-muted/50 focus:outline-none focus:border-amber-500/40"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-text-muted" />
            {typeFilters.map((t) => (
              <button key={t} onClick={() => setTypeFilter(t)}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  typeFilter === t ? 'bg-amber-500 text-navy-900 border-amber-500' : 'bg-transparent text-text-muted border-navy-700/40 hover:border-amber-500/40'
                }`}>{t}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {allianceFilters.map((a) => (
              <button key={a} onClick={() => setAllianceFilter(a)}
                className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  allianceFilter === a ? 'bg-amber-500 text-navy-900 border-amber-500' : 'bg-transparent text-text-muted border-navy-700/40 hover:border-amber-500/40'
                }`}>{a}</button>
            ))}
          </div>
        </div>

        {/* Party Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((party, i) => (
            <motion.div key={party.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link to={`/know/parties/${party.id}`} className="no-underline block group">
                <div className="glass rounded-xl p-5 h-full border border-navy-700/30 hover:border-amber-500/30 transition-all hover:shadow-lg hover:shadow-amber-500/5"
                  style={{ borderLeftColor: party.color, borderLeftWidth: '4px' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{party.symbol}</span>
                    <div>
                      <h3 className="font-sora font-bold text-base text-text-primary group-hover:text-amber-500 transition-colors">{party.shortName}</h3>
                      <span className="text-text-muted text-xs">{party.name}</span>
                    </div>
                  </div>
                  <p className="text-text-muted text-xs leading-relaxed mb-3 line-clamp-2">{party.about}</p>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: party.color + '20', color: party.color }}>{party.ideology}</span>
                    <span className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">{party.type}</span>
                    {party.alliance && party.alliance !== 'None' && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs">{party.alliance.split(' — ')[0]}</span>
                    )}
                    <span className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">Est. {party.founded}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-text-muted">No parties match your filters.</div>
        )}
      </div>
    </PageWrapper>
  );
}
