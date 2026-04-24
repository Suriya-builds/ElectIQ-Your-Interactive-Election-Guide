import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MapPin, Crown, Star, Users, Calendar, Award, ArrowLeft, MessageCircle } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import statesData from '../../data/india/statesData';
import { useChatContext } from '../../context/ChatContext';

function ChartTooltip({ active, payload }) {
  if (active && payload?.[0]) {
    const d = payload[0].payload;
    return (
      <div className="glass rounded-lg p-2 border border-navy-700/50 text-xs">
        <div className="font-bold text-text-primary">{d.year} — {d.winner}</div>
        <div className="text-amber-500">{d.seats} seats</div>
        <div className="text-text-muted">CM: {d.cm}</div>
      </div>
    );
  }
  return null;
}

export default function StateDeepDive() {
  const { stateName } = useParams();
  const { prefillAndOpen } = useChatContext();
  const decoded = decodeURIComponent(stateName);
  const state = statesData[decoded];

  if (!state) {
    return (
      <PageWrapper>
        <div className="max-w-container mx-auto px-4 py-12 text-center">
          <h1 className="font-sora font-bold text-2xl text-text-primary mb-4">State not found: {decoded}</h1>
          <p className="text-text-muted mb-6">We don't have detailed data for this state yet. We're expanding coverage soon.</p>
          <Link to="/know" className="text-amber-500 no-underline flex items-center justify-center gap-2">
            <ArrowLeft size={16} /> Back to Know Your Democracy
          </Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { label: decoded }]} />

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <MapPin size={28} className="text-amber-500" />
            <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary">{decoded}</h1>
          </div>
          <p className="text-text-muted text-lg">Capital: {state.capital} • {state.lokSabhaSeats} Lok Sabha seats • {state.vidhanSabhaSeats} Assembly seats</p>
        </motion.div>

        {/* CM & Governor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="glass rounded-xl p-5 border-l-4 border-amber-500">
            <div className="flex items-center gap-3 mb-2">
              <Crown size={20} className="text-amber-500" />
              <span className="text-text-muted text-xs uppercase font-medium">Chief Minister</span>
            </div>
            <h3 className="font-sora font-bold text-lg text-text-primary">{state.currentCM}</h3>
            <span className="text-text-muted text-sm">{state.cmParty}</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="glass rounded-xl p-5 border-l-4 border-purple-400">
            <div className="flex items-center gap-3 mb-2">
              <Star size={20} className="text-purple-400" />
              <span className="text-text-muted text-xs uppercase font-medium">Governor</span>
            </div>
            <h3 className="font-sora font-bold text-lg text-text-primary">{state.currentGovernor}</h3>
            <span className="text-text-muted text-sm">Appointed by Centre</span>
          </motion.div>
        </div>

        {/* Dominant Parties */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-xl p-5 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Users size={18} className="text-amber-500" />
            <h3 className="font-sora font-bold text-lg text-text-primary">Dominant Parties</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {state.dominantParties?.map(p => (
              <span key={p} className="px-3 py-1.5 rounded-full bg-navy-800/60 text-text-primary text-sm border border-navy-700/40">{p}</span>
            ))}
          </div>
        </motion.div>

        {/* Assembly History Chart */}
        {state.assemblyHistory?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="glass rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={18} className="text-amber-500" />
              <h3 className="font-sora font-bold text-lg text-text-primary">Assembly Election History</h3>
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={state.assemblyHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E2D40" />
                  <XAxis dataKey="year" stroke="#64748B" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748B" tick={{ fontSize: 11 }} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="seats" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-4">
              {state.assemblyHistory.map(ah => (
                <div key={ah.year} className="p-3 rounded-lg bg-navy-800/40 border border-navy-700/20">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-sora font-bold text-amber-500 text-sm">{ah.year}</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs">{ah.seats} seats</span>
                  </div>
                  <div className="text-text-primary text-xs font-medium">{ah.winner}</div>
                  <div className="text-text-muted text-xs">CM: {ah.cm}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Notable Leaders */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="glass rounded-xl p-5 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Award size={18} className="text-amber-500" />
            <h3 className="font-sora font-bold text-lg text-text-primary">Notable Leaders</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {state.notableLeaders?.map(l => (
              <span key={l} className="px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-sm border border-amber-500/20">{l}</span>
            ))}
          </div>
        </motion.div>

        {/* State Schemes */}
        {state.majorStateSchemes?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="glass rounded-xl p-5 mb-8">
            <h3 className="font-sora font-bold text-lg text-text-primary mb-3">Major State Schemes</h3>
            <ul className="space-y-2">
              {state.majorStateSchemes.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                  <span className="text-amber-500 mt-0.5">▸</span> {s}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Landmark Events */}
        {state.landmarkEvents?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="glass rounded-xl p-5 mb-8">
            <h3 className="font-sora font-bold text-lg text-text-primary mb-3">Landmark Events</h3>
            <div className="relative border-l-2 border-amber-500/30 ml-2">
              {state.landmarkEvents.map((e, i) => (
                <div key={i} className="relative pl-5 pb-3">
                  <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-amber-500" />
                  <p className="text-text-muted text-sm">{e}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Ask Vox */}
        <button
          onClick={() => prefillAndOpen(`Tell me about the political history and current situation in ${decoded}`)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/10 text-amber-500 text-sm font-medium border border-amber-500/20 hover:bg-amber-500/20 transition-colors cursor-pointer"
        >
          <MessageCircle size={16} /> Ask Vox about {decoded}
        </button>
      </div>
    </PageWrapper>
  );
}
