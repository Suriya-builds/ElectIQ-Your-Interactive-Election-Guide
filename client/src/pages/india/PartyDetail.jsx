import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ArrowLeft, MessageCircle, TrendingUp, Award, AlertTriangle, BarChart3 } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import parties from '../../data/india/parties';
import { useChatContext } from '../../context/ChatContext';

const tabItems = ['Overview', 'Achievements', 'Controversies', 'Elections'];

function ChartTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="glass rounded-lg p-2 border border-navy-700/50 text-xs">
        <div className="font-bold text-text-primary">{d.year}</div>
        <div className="text-amber-500">{d.seats} seats</div>
      </div>
    );
  }
  return null;
}

export default function PartyDetail() {
  const { partyId } = useParams();
  const [activeTab, setActiveTab] = useState(0);
  const { prefillAndOpen } = useChatContext();

  const party = parties.find(p => p.id === partyId);

  if (!party) {
    return (
      <PageWrapper>
        <div className="max-w-container mx-auto px-4 py-12 text-center">
          <h1 className="font-sora font-bold text-2xl text-text-primary mb-4">Party not found</h1>
          <Link to="/know/parties" className="text-amber-500 no-underline">← Back to Parties</Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { to: '/know/parties', label: 'Parties' }, { label: party.shortName }]} />

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 sm:p-8 mb-8 border-l-4"
          style={{ borderLeftColor: party.color }}>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{party.symbol}</span>
            <div>
              <h1 className="font-sora font-extrabold text-2xl sm:text-3xl text-text-primary">{party.name}</h1>
              <span className="text-text-muted text-sm">{party.shortName} • Est. {party.founded}</span>
            </div>
          </div>
          <p className="text-text-muted text-sm leading-relaxed mb-4">{party.about}</p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: party.color + '20', color: party.color }}>{party.ideology}</span>
            <span className="px-3 py-1 rounded-full bg-navy-800/60 text-text-muted text-xs">{party.type}</span>
            {party.alliance && <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs">{party.alliance}</span>}
            <span className="px-3 py-1 rounded-full bg-navy-800/60 text-text-muted text-xs">Founded by {party.founder}</span>
            <span className="px-3 py-1 rounded-full bg-navy-800/60 text-text-muted text-xs">President: {party.currentPresident}</span>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex border-b border-navy-700/30 mb-6">
          {tabItems.map((tab, i) => (
            <button key={tab} onClick={() => setActiveTab(i)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer bg-transparent ${
                activeTab === i ? 'text-amber-500 border-amber-500' : 'text-text-muted border-transparent hover:text-text-primary'
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {activeTab === 0 && (
              <div className="space-y-4">
                <div className="glass rounded-xl p-5">
                  <h3 className="font-sora font-bold text-lg text-text-primary mb-2">About</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{party.about}</p>
                </div>
                <div className="glass rounded-xl p-5">
                  <h3 className="font-sora font-bold text-lg text-text-primary mb-2">Ideology</h3>
                  <p className="text-text-muted text-sm">{party.ideologyDetails}</p>
                </div>
                <div className="glass rounded-xl p-5">
                  <h3 className="font-sora font-bold text-lg text-text-primary mb-2">Active States</h3>
                  <div className="flex flex-wrap gap-2">
                    {party.activeStates?.map(s => (
                      <span key={s} className="px-3 py-1 rounded-full bg-navy-800/60 text-text-primary text-xs">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div className="space-y-3">
                {party.achievements?.map((a, i) => (
                  <div key={i} className="glass rounded-xl p-4 flex gap-4">
                    <div className="shrink-0">
                      <Award size={16} className="text-emerald-400 mt-0.5" />
                    </div>
                    <div>
                      <span className="text-xs text-amber-500 font-medium">{a.year}</span>
                      <p className="text-text-primary text-sm mt-0.5">{a.item}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 2 && (
              <div className="space-y-3">
                {party.controversies?.map((c, i) => (
                  <div key={i} className="glass rounded-xl p-4 flex gap-4 border-l-2 border-red-500/40">
                    <div className="shrink-0">
                      <AlertTriangle size={16} className="text-red-400 mt-0.5" />
                    </div>
                    <div>
                      <span className="text-xs text-red-400 font-medium">{c.year}</span>
                      <p className="text-text-primary text-sm mt-0.5">{c.item}</p>
                    </div>
                  </div>
                ))}
                <div className="p-3 rounded-lg bg-navy-800/30 text-text-muted/60 text-xs text-center">
                  Controversies are presented factually from official records and credible sources. This platform does not take political positions.
                </div>
              </div>
            )}

            {activeTab === 3 && (
              <div>
                <div className="glass rounded-2xl p-6 mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 size={18} className="text-amber-500" />
                    <h3 className="font-sora font-bold text-lg text-text-primary">Lok Sabha Seats Won</h3>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={party.electionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1E2D40" />
                        <XAxis dataKey="year" stroke="#64748B" tick={{ fontSize: 10 }} />
                        <YAxis stroke="#64748B" tick={{ fontSize: 10 }} />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar dataKey="seats" fill={party.color} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {party.electionData?.map(d => (
                    <div key={d.year} className="glass rounded-xl p-3 text-center">
                      <div className="text-text-muted text-xs">{d.year}</div>
                      <div className="font-sora font-bold text-xl mt-1" style={{ color: party.color }}>{d.seats}</div>
                      <div className="text-text-muted text-xs">seats</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Ask Vox */}
        <div className="mt-8">
          <button
            onClick={() => prefillAndOpen(`Tell me about the ${party.name} (${party.shortName}) — their history, achievements, and controversies`)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500/10 text-amber-500 text-sm font-medium border border-amber-500/20 hover:bg-amber-500/20 transition-colors cursor-pointer"
          >
            <MessageCircle size={16} /> Ask Vox about {party.shortName}
          </button>
        </div>
      </div>
    </PageWrapper>
  );
}
