import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ChevronDown, ChevronUp, TrendingUp, Award } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import electionHistory from '../../data/india/electionHistory';
import { useChatContext } from '../../context/ChatContext';

const decadeFilters = ['All', '1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="glass rounded-lg p-3 border border-navy-700/50 text-sm">
        <div className="font-sora font-bold text-text-primary">{d.year} — {d.electionNumber} Lok Sabha</div>
        <div className="text-amber-500 font-medium mt-1">Turnout: {d.turnout}%</div>
        <div className="text-text-muted">Winner: {d.winner} ({d.seats_won} seats)</div>
      </div>
    );
  }
  return null;
}

function ElectionNode({ election, isOpen, toggle }) {
  const { prefillAndOpen } = useChatContext();

  return (
    <div className="relative pl-8">
      {/* Timeline dot */}
      <div className="absolute left-0 top-5 w-4 h-4 rounded-full bg-amber-500 border-2 border-navy-900 z-10" />

      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-4">
        <button onClick={toggle} className="w-full text-left bg-transparent border-none cursor-pointer p-0">
          <div className="glass rounded-xl p-4 hover:border-amber-500/30 border border-navy-700/30 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="font-sora font-extrabold text-2xl text-amber-500">{election.year}</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-medium">{election.electionNumber}</span>
                {election.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium flex items-center gap-1">
                    <Award size={10} /> {election.badge}
                  </span>
                )}
              </div>
              {isOpen ? <ChevronUp size={16} className="text-amber-500" /> : <ChevronDown size={16} className="text-text-muted" />}
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <span className="text-text-primary"><span className="text-text-muted">Winner:</span> {election.winner}</span>
              <span className="text-text-primary"><span className="text-text-muted">Seats:</span> {election.seats_won}/{election.seats}</span>
              <span className="text-text-primary"><span className="text-text-muted">PM:</span> {election.pm}</span>
              <span className="text-text-primary"><span className="text-text-muted">Turnout:</span> {election.turnout}%</span>
            </div>
          </div>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="ml-0 mt-2 p-4 rounded-xl bg-navy-800/40 border border-navy-700/20">
                <p className="text-text-primary text-sm leading-relaxed mb-3">{election.summary}</p>
                {election.landmark && (
                  <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/15 mb-3">
                    <span className="text-xs text-amber-500 font-bold">📌 LANDMARK</span>
                    <p className="text-text-muted text-xs mt-1">{election.landmark}</p>
                  </div>
                )}
                <div className="mb-3">
                  <span className="text-xs text-text-muted font-medium">Key Issues:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {election.keyIssues?.map((issue, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full bg-navy-800/60 text-text-muted text-xs">{issue}</span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => prefillAndOpen(`Tell me about the ${election.year} Indian general election (${election.electionNumber} Lok Sabha)`)}
                  className="text-xs text-amber-500 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-amber-500/20 transition-colors"
                >
                  💬 Ask Vox about {election.year}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function ElectionHistory() {
  const [activeDecade, setActiveDecade] = useState('All');
  const [openId, setOpenId] = useState(null);

  const filtered = useMemo(() => {
    if (activeDecade === 'All') return electionHistory;
    const dec = parseInt(activeDecade);
    return electionHistory.filter(e => e.year >= dec && e.year < dec + 10);
  }, [activeDecade]);

  const chartData = electionHistory.map(e => ({ year: e.year, turnout: e.turnout, winner: e.winner, electionNumber: e.electionNumber, seats_won: e.seats_won, seats: e.seats }));

  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { label: 'Election History' }]} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary mb-3">
            <span className="gradient-amber-text">75+ Years</span> of Elections
          </h1>
          <p className="text-text-muted text-lg">18 general elections. From bullock carts to EVMs. The story of India's democracy.</p>
        </motion.div>

        {/* Turnout Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 mb-10"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-amber-500" />
            <h2 className="font-sora font-bold text-lg text-text-primary">Voter Turnout Over Time</h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D40" />
                <XAxis dataKey="year" stroke="#64748B" tick={{ fontSize: 11 }} />
                <YAxis domain={[40, 75]} stroke="#64748B" tick={{ fontSize: 11 }} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="turnout" stroke="#F59E0B" strokeWidth={2.5} dot={{ fill: '#F59E0B', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Decade Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {decadeFilters.map((dec) => (
            <button
              key={dec}
              onClick={() => setActiveDecade(dec)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                activeDecade === dec
                  ? 'bg-amber-500 text-navy-900 border-amber-500'
                  : 'bg-transparent text-text-muted border-navy-700/40 hover:border-amber-500/40'
              }`}
            >
              {dec}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-navy-700/40 ml-2">
          {filtered.map((election) => (
            <ElectionNode key={election.id} election={election} isOpen={openId === election.id} toggle={() => setOpenId(openId === election.id ? null : election.id)} />
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
