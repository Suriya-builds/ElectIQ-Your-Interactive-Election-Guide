import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Crown, Clock, Users, BookOpen, Megaphone, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import statesData from '../../data/india/statesData';

const featureCards = [
  { to: '/know/roles', icon: Crown, title: "Who's Who", desc: 'President, PM, MP, MLA — every role explained simply', color: 'from-amber-500/20 to-amber-600/5' },
  { to: '/know/history', icon: Clock, title: 'Election History', desc: '18 general elections from 1951 to 2024', color: 'from-emerald-400/20 to-emerald-500/5' },
  { to: '/know/parties', icon: Users, title: 'Political Parties', desc: 'National & regional parties — achievements and controversies', color: 'from-sky-400/20 to-sky-500/5' },
  { to: '/know/leaders', icon: BookOpen, title: 'Leaders Directory', desc: 'Political leaders who shaped India', color: 'from-purple-400/20 to-purple-500/5' },
  { to: '/know/schemes', icon: Sparkles, title: 'Government Schemes', desc: 'Schemes that changed India (and some that didn\'t)', color: 'from-pink-400/20 to-pink-500/5' },
  { to: '/know/protests', icon: Megaphone, title: 'Movements & Protests', desc: 'When India spoke up — major political movements', color: 'from-orange-400/20 to-orange-500/5' },
];

const stats = ["18 General Elections", "900M+ Voters", "75+ Years", "28 States", "8 UTs", "543 Constituencies"];
const stateNames = Object.keys(statesData);

export default function KnowHub() {
  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ label: 'Know Your Democracy' }]} />

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <span className="text-amber-500 text-sm font-medium">🇮🇳 India Edition</span>
          </div>
          <h1 className="font-sora font-extrabold text-4xl sm:text-5xl md:text-6xl text-text-primary mb-4 leading-tight">
            Know Your <span className="gradient-amber-text">Democracy</span>
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto mb-8">
            From Independence to Today — Everything you were never taught in school.
            India's political history, parties, leaders, and your rights — explained simply.
          </p>

          {/* Stats ticker */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {stats.map((stat, i) => (
              <motion.span
                key={stat}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * i }}
                className="px-3 py-1.5 rounded-full bg-navy-800/60 border border-navy-700/30 text-text-muted text-sm"
              >
                {stat}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* New Voter CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Link to="/know/roles" className="block mb-12 no-underline">
            <div className="relative overflow-hidden rounded-2xl border-2 border-amber-500/30 bg-gradient-to-r from-amber-500/10 to-amber-600/5 p-6 sm:p-8 hover:border-amber-500/50 transition-colors group">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-amber-500 text-sm font-bold uppercase tracking-wider">New Voter?</span>
                  <h3 className="font-sora font-bold text-xl sm:text-2xl text-text-primary mt-1 mb-2">Start Here — Understand Who Runs India</h3>
                  <p className="text-text-muted text-sm">Every political role explained like you're 18 and voting for the first time.</p>
                </div>
                <ArrowRight size={24} className="text-amber-500 group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {featureCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div key={card.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }}>
                <Link to={card.to} className="no-underline block group">
                  <div className={`h-full p-6 rounded-xl bg-gradient-to-br ${card.color} border border-navy-700/30 hover:border-amber-500/30 transition-all hover:shadow-lg hover:shadow-amber-500/5`}>
                    <Icon size={28} className="text-amber-500 mb-3" />
                    <h3 className="font-sora font-bold text-lg text-text-primary mb-1 group-hover:text-amber-500 transition-colors">{card.title}</h3>
                    <p className="text-text-muted text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* State Explorer Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="rounded-2xl bg-navy-800/40 border border-navy-700/30 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <MapPin size={24} className="text-amber-500" />
              <h2 className="font-sora font-bold text-2xl text-text-primary">Explore by State</h2>
            </div>
            <p className="text-text-muted text-sm mb-6">Dive deep into any state's political history, leaders, and elections.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {stateNames.map((state) => (
                <Link
                  key={state}
                  to={`/know/state/${encodeURIComponent(state)}`}
                  className="no-underline px-4 py-3 rounded-xl bg-navy-800/60 border border-navy-700/40 text-text-primary text-sm font-medium hover:border-amber-500/40 hover:bg-amber-500/5 transition-all text-center"
                >
                  {state}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <p className="text-center text-text-muted/50 text-xs mt-12 max-w-2xl mx-auto">
          All political information is sourced from publicly available election commission records, court documents, and credible Indian news organizations. This platform is non-partisan and presents factual information for civic education purposes only.
        </p>
      </div>
    </PageWrapper>
  );
}
