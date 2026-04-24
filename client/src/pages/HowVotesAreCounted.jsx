import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Vote, Cpu, Search, FileCheck, ShieldCheck } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

function StatBubble({ value, suffix = '', label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const count = useCountUp(value, 2000, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="inline-flex flex-col items-center p-6 rounded-2xl bg-amber-500/5 border border-amber-500/10"
    >
      <span className="font-sora font-extrabold text-3xl sm:text-4xl text-amber-500">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="text-text-muted text-sm mt-1">{label}</span>
    </motion.div>
  );
}

const sections = [
  {
    id: 1,
    icon: Vote,
    title: 'EVM Voting at the Booth',
    description: `On polling day, voters head to their assigned polling booth — typically a school, community hall, or government building. After verifying your identity with an approved photo ID, the Presiding Officer applies indelible ink to your left index finger. You then enter the voting compartment where the Electronic Voting Machine (EVM) displays candidate names and party symbols. Press the button next to your chosen candidate. The VVPAT machine prints a paper slip showing your choice for 7 seconds before it drops into a sealed box. One voter, one vote — simple and secure.`,
    stat: { value: 640, suffix: 'M+', label: 'voters in 2024 Lok Sabha' },
  },
  {
    id: 2,
    icon: Cpu,
    title: 'The EVM & VVPAT System',
    description: `India's EVMs are standalone, battery-operated machines with no internet connectivity — making remote hacking impossible. Each EVM consists of a Ballot Unit (where voters press buttons) and a Control Unit (operated by election officials). The VVPAT (Voter Verifiable Paper Audit Trail) was made mandatory from 2019 to provide a physical paper record of every EVM vote. EVMs use one-time programmable (OTP) chips manufactured by Bharat Electronics Limited (BEL) and Electronics Corporation of India Limited (ECIL). Each machine undergoes multiple rounds of testing before deployment.`,
    stat: { value: 55, suffix: 'L+', label: 'EVMs deployed in 2024' },
  },
  {
    id: 3,
    icon: Search,
    title: 'Counting Day Process',
    description: `All votes from all phases are counted on a single day at designated counting centers. The process begins at 8 AM with postal ballots being counted first. Then, EVM results are tallied round by round — each round covering one Assembly Segment within a Lok Sabha constituency. The Returning Officer and candidates' counting agents observe the entire process. Before counting, EVMs are matched against paper seals and deployment records to ensure tamper-proof integrity. Results are transmitted to the Election Commission in real-time.`,
    stat: { value: 543, suffix: '', label: 'constituencies counted simultaneously' },
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: 'VVPAT Verification & Audits',
    description: `To ensure accuracy, the Supreme Court of India mandated that VVPAT paper slips from 5 randomly selected booths in every constituency must be matched against EVM results. This covers approximately 20,000+ booths nationwide. If any mismatch is found, it triggers a larger audit. The entire VVPAT verification process is conducted under the supervision of the Returning Officer, with representatives of candidates present as observers. This dual verification system provides both speed (EVMs) and trust (paper trail).`,
    stat: { value: 20, suffix: 'K+', label: 'VVPAT booths verified per election' },
  },
  {
    id: 5,
    icon: FileCheck,
    title: 'Results Declaration',
    description: `As counting completes for each constituency, the Returning Officer officially declares the result and issues a Certificate of Election to the winning candidate. Results are published on the ECI website (results.eci.gov.in) in real-time. The party or coalition that secures a simple majority (272+ seats in Lok Sabha) is invited by the President to form the government. The entire process — from the last vote cast to the final result — is completed in a single day, making India's counting process one of the fastest in the world for its scale.`,
    stat: { value: 272, suffix: '+', label: 'seats needed for majority' },
  },
];

export default function HowVotesAreCounted() {
  return (
    <PageWrapper>
      {/* Header */}
      <section className="py-12 sm:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="font-sora font-extrabold text-3xl sm:text-4xl md:text-5xl text-text-primary mb-4">
              How Votes Are <span className="gradient-amber-text">Counted</span>
            </h1>
            <p className="text-text-muted text-lg max-w-xl mx-auto">
              From pressing the EVM button to the official declaration of results.
            </p>
          </motion.div>

          {/* Sections */}
          <div className="space-y-24">
            {sections.map((section, i) => {
              const Icon = section.icon;
              const isEven = i % 2 === 0;

              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  {/* Background section number */}
                  <div className="absolute -top-8 left-0 right-0 pointer-events-none select-none">
                    <span className="font-sora font-extrabold text-[120px] sm:text-[180px] text-navy-800/30 leading-none">
                      0{section.id}
                    </span>
                  </div>

                  <div className={`relative z-10 flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16`}>
                    {/* Icon + Stat */}
                    <div className="lg:w-2/5 flex flex-col items-center text-center">
                      <motion.div
                        whileInView={{ scale: [0.8, 1] }}
                        viewport={{ once: true }}
                        className="w-24 h-24 rounded-2xl gradient-amber flex items-center justify-center mb-6 shadow-lg"
                      >
                        <Icon size={44} className="text-navy-900" />
                      </motion.div>

                      <StatBubble {...section.stat} />
                    </div>

                    {/* Content */}
                    <div className="lg:w-3/5">
                      <h2 className="font-sora font-bold text-2xl sm:text-3xl text-text-primary mb-4">{section.title}</h2>
                      <p className="text-text-muted text-base leading-relaxed">{section.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-20 p-8 rounded-2xl bg-gradient-to-r from-amber-500/10 to-emerald-400/10 border border-navy-700/30"
          >
            <h3 className="font-sora font-bold text-xl text-text-primary mb-2">Every Vote Is Verified</h3>
            <p className="text-text-muted max-w-lg mx-auto">
              EVMs, VVPAT paper trails, multi-layer audits, and transparent counting — 
              India's election system ensures every vote is counted accurately. This is the world's largest democracy in action.
            </p>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
