import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { useChatContext } from '../context/ChatContext';
import timelineData from '../data/timeline';

const statusColors = {
  past: { bg: 'bg-text-muted/20', text: 'text-text-muted', border: 'border-text-muted/30', label: 'Completed' },
  current: { bg: 'bg-amber-500/20', text: 'text-amber-500', border: 'border-amber-500/50', label: 'Current' },
  upcoming: { bg: 'bg-emerald-400/20', text: 'text-emerald-400', border: 'border-emerald-400/50', label: 'Upcoming' },
};

function getIcon(iconName) {
  const Icon = LucideIcons[iconName];
  return Icon || LucideIcons.Circle;
}

export default function Timeline() {
  const [selectedNode, setSelectedNode] = useState(null);
  const { prefillAndOpen } = useChatContext();

  return (
    <PageWrapper>
      <section className="py-12 sm:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h1 className="font-sora font-extrabold text-3xl sm:text-4xl md:text-5xl text-text-primary mb-4">
              Election <span className="gradient-amber-text">Timeline</span>
            </h1>
            <p className="text-text-muted text-lg max-w-xl mx-auto">
              Follow every phase of an Indian general election, from ECI announcement to swearing-in.
            </p>
          </motion.div>

          {/* Desktop Horizontal Timeline */}
          <div className="hidden lg:block overflow-x-auto pb-8">
            <div className="relative px-8" style={{ minWidth: `${timelineData.length * 130}px` }}>
              {/* Connecting Line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="absolute top-[44px] left-8 right-8 h-1 timeline-line rounded-full origin-left"
              />

              {/* Nodes */}
              <div className="flex justify-between relative">
                {timelineData.map((node, i) => {
                  const status = statusColors[node.status];
                  const Icon = getIcon(node.icon);

                  return (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex flex-col items-center cursor-pointer group"
                      style={{ width: `${100 / timelineData.length}%`, minWidth: '110px' }}
                      onClick={() => setSelectedNode(node)}
                    >
                      {/* Node Circle */}
                      <motion.div
                        whileHover={{ scale: 1.15 }}
                        className={`w-[88px] h-[88px] rounded-full flex items-center justify-center border-2 ${status.border} ${status.bg} transition-all group-hover:shadow-lg ${
                          node.status === 'current' ? 'glow-amber' : ''
                        }`}
                      >
                        <Icon size={28} className={status.text} />
                      </motion.div>

                      {/* Label */}
                      <p className="text-text-primary text-xs font-semibold text-center mt-3 mb-1 font-sora leading-tight px-1 w-[110px]">
                        {node.phase}
                      </p>
                      <p className="text-text-muted text-[10px] text-center">{node.dateRange.split(',')[0]}</p>

                      {/* Status Badge */}
                      <span className={`mt-1 px-2 py-0.5 rounded-full text-[9px] font-semibold ${status.bg} ${status.text}`}>
                        {status.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Vertical Timeline */}
          <div className="lg:hidden relative pl-8">
            {/* Vertical Line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute left-[19px] top-0 bottom-0 w-0.5 timeline-line-vertical origin-top"
            />

            <div className="space-y-6">
              {timelineData.map((node, i) => {
                const status = statusColors[node.status];
                const Icon = getIcon(node.icon);

                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.06 }}
                    className="relative flex items-start gap-4 cursor-pointer group"
                    onClick={() => setSelectedNode(node)}
                  >
                    {/* Node dot */}
                    <div className={`absolute -left-8 w-10 h-10 rounded-full flex items-center justify-center border-2 ${status.border} ${status.bg} shrink-0 ${
                      node.status === 'current' ? 'glow-amber' : ''
                    }`}>
                      <Icon size={16} className={status.text} />
                    </div>

                    {/* Content */}
                    <div className="ml-6 p-4 rounded-card bg-navy-800/60 border border-navy-700/50 group-hover:border-amber-500/30 transition-all flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-sora font-semibold text-text-primary text-sm m-0">{node.phase}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${status.bg} ${status.text}`}>
                          {status.label}
                        </span>
                      </div>
                      <p className="text-text-muted text-xs m-0">{node.dateRange}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedNode && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setSelectedNode(null)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="w-full max-w-lg bg-navy-800 border border-navy-700/50 rounded-2xl overflow-hidden shadow-2xl max-h-[85vh] overflow-y-auto pointer-events-auto"
              >
              {/* Modal Header */}
              <div className={`p-6 border-b border-navy-700/30 ${
                selectedNode.status === 'current' ? 'bg-amber-500/5' : ''
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {(() => {
                      const Icon = getIcon(selectedNode.icon);
                      const status = statusColors[selectedNode.status];
                      return (
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${status.bg} border ${status.border}`}>
                          <Icon size={22} className={status.text} />
                        </div>
                      );
                    })()}
                    <div>
                      <h2 className="font-sora font-bold text-text-primary text-xl m-0">{selectedNode.phase}</h2>
                      <p className="text-text-muted text-sm m-0">{selectedNode.dateRange}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="p-2 text-text-muted hover:text-text-primary transition-colors bg-transparent border-none cursor-pointer rounded-lg hover:bg-navy-700/50"
                    aria-label="Close modal"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5">
                <div>
                  <p className="text-text-primary text-sm leading-relaxed m-0">{selectedNode.description}</p>
                </div>

                <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                  <h4 className="font-sora font-semibold text-amber-500 text-sm mb-2 m-0">💡 Why It Matters</h4>
                  <p className="text-text-primary text-sm m-0 leading-relaxed">{selectedNode.whyItMatters}</p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-400/5 border border-emerald-400/10">
                  <h4 className="font-sora font-semibold text-emerald-400 text-sm mb-2 m-0">✅ What You Can Do</h4>
                  <p className="text-text-primary text-sm m-0 leading-relaxed">{selectedNode.citizenAction}</p>
                </div>

                {/* Ask Vox Button */}
                <button
                  onClick={() => {
                    setSelectedNode(null);
                    prefillAndOpen(`Can you explain the "${selectedNode.phase}" phase of the election process in simple terms?`);
                  }}
                  className="w-full py-3 px-4 rounded-xl gradient-amber text-navy-900 font-dm font-bold text-sm flex items-center justify-center gap-2 border-none cursor-pointer hover:opacity-90 transition-opacity"
                  aria-label={`Ask Vox about ${selectedNode.phase}`}
                >
                  <MessageCircle size={16} />
                  Ask Vox About This
                </button>
              </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </PageWrapper>
  );
}
