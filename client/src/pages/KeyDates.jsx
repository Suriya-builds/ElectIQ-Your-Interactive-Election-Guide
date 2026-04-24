import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import keyDatesData from '../data/keyDates';

function getIcon(iconName) {
  const Icon = LucideIcons[iconName];
  return Icon || LucideIcons.Calendar;
}

function getTimeRemaining(dateStr) {
  const now = new Date();
  const target = new Date(dateStr + 'T00:00:00');
  const diff = target - now;

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    total: diff,
  };
}

function getUrgencyColor(days, threshold) {
  if (days <= threshold.urgent) return { border: 'border-danger', text: 'text-danger', bg: 'bg-danger/5', glow: 'glow-danger', label: 'Urgent' };
  if (days <= threshold.soon) return { border: 'border-amber-500', text: 'text-amber-500', bg: 'bg-amber-500/5', glow: 'glow-amber', label: 'Coming Soon' };
  return { border: 'border-emerald-400', text: 'text-emerald-400', bg: 'bg-emerald-400/5', glow: 'glow-emerald', label: 'Plenty of Time' };
}

function CountdownCard({ event, date, description, icon, urgencyThreshold, index }) {
  const [time, setTime] = useState(getTimeRemaining(date));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeRemaining(date));
    }, 1000);
    return () => clearInterval(interval);
  }, [date]);

  const Icon = getIcon(icon);
  const urgency = getUrgencyColor(time.days, urgencyThreshold);
  const isPast = time.total <= 0;

  const digits = [
    { value: time.days, label: 'DAYS' },
    { value: time.hours, label: 'HRS' },
    { value: time.minutes, label: 'MIN' },
    { value: time.seconds, label: 'SEC' },
  ];

  // Google Calendar link
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event)}&dates=${date.replace(/-/g, '')}/${date.replace(/-/g, '')}&details=${encodeURIComponent(description)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <motion.div
        whileHover={{ y: -4 }}
        className={`relative overflow-hidden rounded-2xl bg-navy-800/60 border ${isPast ? 'border-navy-700/30' : urgency.border + '/30'} p-6 transition-all`}
      >
        {/* Top colored accent line */}
        <div className={`absolute top-0 left-0 right-0 h-1 ${isPast ? 'bg-navy-700/50' : ''}`}
          style={!isPast ? {
            background: urgency.text === 'text-danger' ? '#EF4444' : urgency.text === 'text-amber-500' ? '#F59E0B' : '#34D399'
          } : {}}
        />

        {/* Icon + urgency badge */}
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isPast ? 'bg-navy-700/30' : urgency.bg} transition-colors`}>
            <Icon size={24} className={isPast ? 'text-text-muted' : urgency.text} />
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isPast ? 'bg-navy-700/30 text-text-muted' : urgency.bg + ' ' + urgency.text
          }`}>
            {isPast ? 'Passed' : urgency.label}
          </span>
        </div>

        {/* Event name */}
        <h3 className="font-sora font-bold text-text-primary text-lg mb-2">{event}</h3>
        <p className="text-text-muted text-sm mb-5 leading-relaxed">{description}</p>

        {/* Date */}
        <p className="text-text-muted text-xs mb-4">
          📅 {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        {/* Countdown */}
        {!isPast ? (
          <div className="grid grid-cols-4 gap-2">
            {digits.map((d) => (
              <div key={d.label} className="text-center">
                <div className={`font-mono font-bold text-2xl sm:text-3xl ${urgency.text} mb-1`}>
                  {String(d.value).padStart(2, '0')}
                </div>
                <div className="text-text-muted text-[10px] font-semibold tracking-wider">{d.label}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-text-muted text-sm">This date has passed</p>
          </div>
        )}

        {/* Calendar button */}
        {!isPast && (
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-5 py-2.5 px-4 rounded-xl bg-navy-700/30 text-text-muted text-xs font-semibold text-center hover:bg-navy-700/50 hover:text-text-primary transition-colors no-underline border border-navy-700/30"
          >
            📆 Add to Google Calendar
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function KeyDates() {
  return (
    <PageWrapper>
      <section className="py-12 sm:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-sora font-extrabold text-3xl sm:text-4xl md:text-5xl text-text-primary mb-4">
              Key <span className="gradient-amber-text">Dates</span>
            </h1>
            <p className="text-text-muted text-lg max-w-xl mx-auto">
              Live countdowns to the most important election deadlines. Don't miss a single one.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {keyDatesData.map((date, i) => (
              <CountdownCard key={date.id} {...date} index={i} />
            ))}
          </div>

          {/* Info note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12 max-w-lg mx-auto"
          >
            <p className="text-text-muted text-sm">
              💡 Dates shown are for the 2026 midterm elections. Exact dates vary by state — check your 
              state's election website for specific deadlines.
            </p>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
