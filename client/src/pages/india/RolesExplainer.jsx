import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Shield, Briefcase, Users, Building2, MapPin, Home, Star, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import PageWrapper from '../../components/PageWrapper';
import Breadcrumb from '../../components/Breadcrumb';
import roles from '../../data/india/roles';
import newVoterFAQs from '../../data/india/newVoterFAQs';
import { useChatContext } from '../../context/ChatContext';

const iconMap = { Crown, Shield, Briefcase, Users, Building2, MapPin, Home, Star };
const tabs = ['Simple Words', 'How Chosen', 'Powers', 'Why Needed'];

function RoleCard({ role }) {
  const [activeTab, setActiveTab] = useState(0);
  const { prefillAndOpen } = useChatContext();
  const Icon = iconMap[role.icon] || Crown;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-navy-700/30" style={{ borderLeftColor: role.color, borderLeftWidth: '4px' }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: role.color + '20' }}>
            <Icon size={20} style={{ color: role.color }} />
          </div>
          <div>
            <h3 className="font-sora font-bold text-lg text-text-primary">{role.title}</h3>
            {role.hindiTitle && <span className="text-text-muted text-xs">{role.hindiTitle}</span>}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-navy-700/30">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`flex-1 px-2 py-2.5 text-xs font-medium transition-colors border-none cursor-pointer ${
              activeTab === i ? 'text-amber-500 bg-amber-500/10 border-b-2 border-amber-500' : 'text-text-muted bg-transparent hover:text-text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-5 min-h-[160px]">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
            {activeTab === 0 && (
              <div>
                <p className="text-text-primary text-sm leading-relaxed mb-3">{role.simpleExplanation}</p>
                {role.analogy && (
                  <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/15">
                    <span className="text-xs text-amber-500 font-bold">💡 ANALOGY</span>
                    <p className="text-text-muted text-xs mt-1 leading-relaxed">{role.analogy}</p>
                  </div>
                )}
              </div>
            )}
            {activeTab === 1 && (
              <div>
                <p className="text-text-primary text-sm leading-relaxed mb-3">{role.howChosen}</p>
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="p-2 rounded-lg bg-navy-800/50 text-center">
                    <span className="text-text-muted text-xs">Term</span>
                    <p className="text-text-primary text-sm font-medium mt-0.5">{role.termYears}</p>
                  </div>
                  {role.salary && (
                    <div className="p-2 rounded-lg bg-navy-800/50 text-center">
                      <span className="text-text-muted text-xs">Salary</span>
                      <p className="text-text-primary text-sm font-medium mt-0.5">{role.salary}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
            {activeTab === 2 && (
              <ul className="space-y-2">
                {role.powers?.map((power, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-text-primary">
                    <span className="text-amber-500 mt-1 shrink-0">▸</span>
                    <span>{power}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 3 && (
              <div>
                <p className="text-text-primary text-sm leading-relaxed">{role.whyNeeded || role.simpleExplanation}</p>
                {role.funFact && (
                  <div className="mt-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
                    <span className="text-xs text-emerald-400 font-bold">🎯 FUN FACT</span>
                    <p className="text-text-muted text-xs mt-1">{role.funFact}</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ask Vox */}
      <div className="px-5 pb-4">
        <button
          onClick={() => prefillAndOpen(`Explain the role of ${role.title} in Indian democracy in simple terms`)}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-amber-500/10 text-amber-500 text-xs font-medium border border-amber-500/20 hover:bg-amber-500/20 transition-colors cursor-pointer"
        >
          <MessageCircle size={12} /> Ask Vox about {role.title.split(' ')[0]}
        </button>
      </div>
    </motion.div>
  );
}

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="glass rounded-xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 bg-transparent border-none cursor-pointer text-left">
        <span className="text-text-primary text-sm font-medium pr-4">{faq.question}</span>
        {open ? <ChevronUp size={16} className="text-amber-500 shrink-0" /> : <ChevronDown size={16} className="text-text-muted shrink-0" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-4 pb-4">
              <p className="text-text-muted text-sm leading-relaxed mb-2">{faq.fullAnswer}</p>
              {faq.analogy && (
                <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/15">
                  <span className="text-xs text-amber-500 font-bold">💡 ANALOGY</span>
                  <p className="text-text-muted text-xs mt-1">{faq.analogy}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function RolesExplainer() {
  return (
    <PageWrapper>
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Breadcrumb items={[{ to: '/know', label: 'Know Your Democracy' }, { label: "Who's Who" }]} />

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary mb-3">
            Who Runs <span className="gradient-amber-text">India?</span>
          </h1>
          <p className="text-text-muted text-lg max-w-2xl">Every political role explained like you're 18 and voting for the first time.</p>
        </motion.div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {roles.map((role) => <RoleCard key={role.id} role={role} />)}
        </div>

        {/* Comparison Table */}
        <div className="glass rounded-2xl p-6 mb-16">
          <h2 className="font-sora font-bold text-xl text-text-primary mb-4">Quick Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-700/30">
                  <th className="text-left py-3 text-text-muted font-medium">Role</th>
                  <th className="text-left py-3 text-text-muted font-medium">Chosen By</th>
                  <th className="text-left py-3 text-text-muted font-medium">Term</th>
                  <th className="text-left py-3 text-text-muted font-medium">Level</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { role: 'President', chosen: 'MPs + MLAs (indirect)', term: '5 years', level: 'National' },
                  { role: 'Prime Minister', chosen: 'Majority in Lok Sabha', term: 'As long as majority', level: 'National' },
                  { role: 'MP (Lok Sabha)', chosen: 'Your vote (direct)', term: '5 years', level: 'National' },
                  { role: 'MP (Rajya Sabha)', chosen: 'MLAs (indirect)', term: '6 years', level: 'National' },
                  { role: 'Chief Minister', chosen: 'Majority in Vidhan Sabha', term: '5 years', level: 'State' },
                  { role: 'MLA', chosen: 'Your vote (direct)', term: '5 years', level: 'State' },
                  { role: 'Governor', chosen: 'Appointed by Centre', term: '5 years (transferable)', level: 'State' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-navy-700/20 hover:bg-amber-500/5 transition-colors">
                    <td className="py-3 text-text-primary font-medium">{row.role}</td>
                    <td className="py-3 text-text-muted">{row.chosen}</td>
                    <td className="py-3 text-text-muted">{row.term}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        row.level === 'National' ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-400'
                      }`}>{row.level}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-8">
          <h2 className="font-sora font-bold text-2xl text-text-primary mb-6">New Voter? FAQ</h2>
          <div className="space-y-3">
            {newVoterFAQs.map((faq) => <FAQItem key={faq.id} faq={faq} />)}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
