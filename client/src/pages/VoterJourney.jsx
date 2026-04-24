import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { CheckCircle, ChevronRight, Lightbulb, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';
import PageWrapper from '../components/PageWrapper';
import voterJourneyData from '../data/voterJourney';

function getIcon(iconName) {
  const Icon = LucideIcons[iconName];
  return Icon || LucideIcons.Circle;
}

const STORAGE_KEY = 'electiq-journey-completed';

export default function VoterJourney() {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedSteps));
  }, [completedSteps]);

  const markComplete = (stepId) => {
    if (!completedSteps.includes(stepId)) {
      const newCompleted = [...completedSteps, stepId];
      setCompletedSteps(newCompleted);
      
      // If all steps completed, celebrate
      if (newCompleted.length === voterJourneyData.length) {
        setShowCelebration(true);
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#F59E0B', '#34D399', '#F1F5F9'],
        });
      }
    }
  };

  const goNext = () => {
    if (activeStep < voterJourneyData.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const currentStep = voterJourneyData[activeStep];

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
              Your Voter <span className="gradient-amber-text">Journey</span>
            </h1>
            <p className="text-text-muted text-lg max-w-xl mx-auto">
              Follow these 6 steps to become a confident, informed voter.
            </p>
          </motion.div>

          {/* Celebration Banner */}
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-amber-500/20 to-emerald-400/20 border border-amber-500/30 text-center"
            >
              <PartyPopper size={40} className="text-amber-500 mx-auto mb-3" />
              <h2 className="font-sora font-bold text-2xl text-text-primary mb-2">You're Ready to Vote! 🎉</h2>
              <p className="text-text-muted">Congratulations! You've completed all the steps in the voter journey.</p>
            </motion.div>
          )}

          {/* Layout */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: Stepper */}
            <div className="lg:w-[280px] shrink-0">
              <div className="lg:sticky lg:top-24">
                <div className="relative">
                  {/* Vertical connector line */}
                  <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-navy-700/50" />

                  <div className="space-y-2">
                    {voterJourneyData.map((step, i) => {
                      const isActive = i === activeStep;
                      const isCompleted = completedSteps.includes(step.id);
                      const Icon = getIcon(step.icon);

                      return (
                        <motion.button
                          key={step.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.08 }}
                          onClick={() => setActiveStep(i)}
                          className={`relative w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all cursor-pointer border-none ${
                            isActive
                              ? 'bg-amber-500/10 border border-amber-500/20'
                              : 'bg-transparent hover:bg-navy-800/50'
                          }`}
                        >
                          {/* Step circle */}
                          <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold transition-all ${
                            isCompleted
                              ? 'bg-emerald-400 text-navy-900'
                              : isActive
                              ? 'gradient-amber text-navy-900'
                              : 'bg-navy-700/50 text-text-muted'
                          }`}>
                            {isCompleted ? <CheckCircle size={20} /> : i + 1}
                          </div>

                          <span className={`text-sm font-medium transition-colors ${
                            isActive ? 'text-text-primary' : 'text-text-muted'
                          }`}>
                            {step.title}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Progress */}
                <div className="mt-6 p-4 rounded-xl bg-navy-800/50 border border-navy-700/30">
                  <p className="text-text-muted text-xs mb-2 m-0">Progress</p>
                  <div className="w-full h-2 bg-navy-700/50 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full gradient-amber rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(completedSteps.length / voterJourneyData.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <p className="text-text-muted text-xs mt-2 m-0">{completedSteps.length} of {voterJourneyData.length} complete</p>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex-1"
            >
              <div className="p-6 sm:p-8 rounded-2xl bg-navy-800/50 border border-navy-700/30">
                {/* Step header */}
                <div className="flex items-center gap-4 mb-6">
                  {(() => {
                    const Icon = getIcon(currentStep.icon);
                    return (
                      <div className="w-14 h-14 rounded-xl gradient-amber flex items-center justify-center">
                        <Icon size={28} className="text-navy-900" />
                      </div>
                    );
                  })()}
                  <div>
                    <p className="text-amber-500 text-sm font-semibold m-0">Step {activeStep + 1} of {voterJourneyData.length}</p>
                    <h2 className="font-sora font-bold text-2xl text-text-primary m-0">{currentStep.title}</h2>
                  </div>
                </div>

                {/* Description */}
                <p className="text-text-primary text-base leading-relaxed mb-6">{currentStep.description}</p>

                {/* Dynamic content sections */}
                {currentStep.requirements && (
                  <div className="mb-6">
                    <h3 className="font-sora font-semibold text-text-primary text-lg mb-3">Requirements</h3>
                    <ul className="space-y-2">
                      {currentStep.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-2 text-text-primary text-sm">
                          <CheckCircle size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {currentStep.steps && (
                  <div className="mb-6">
                    <h3 className="font-sora font-semibold text-text-primary text-lg mb-3">Steps</h3>
                    <ol className="space-y-2 list-none pl-0">
                      {currentStep.steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-text-primary text-sm">
                          <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center text-xs font-bold shrink-0">
                            {i + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {currentStep.includes && (
                  <div className="mb-6">
                    <h3 className="font-sora font-semibold text-text-primary text-lg mb-3">What's On Your Ballot</h3>
                    <ul className="space-y-2">
                      {currentStep.includes.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-text-primary text-sm">
                          <span className="text-amber-500">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tips */}
                {currentStep.tips && (
                  <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                    <h4 className="font-sora font-semibold text-amber-500 text-sm mb-3 flex items-center gap-2 m-0">
                      <Lightbulb size={16} /> Tips
                    </h4>
                    <ul className="space-y-2 m-0">
                      {currentStep.tips.map((tip, i) => (
                        <li key={i} className="text-text-primary text-sm leading-relaxed list-none">{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <button
                    onClick={() => markComplete(currentStep.id)}
                    disabled={completedSteps.includes(currentStep.id)}
                    className={`flex-1 py-3 px-6 rounded-xl font-dm font-bold text-sm flex items-center justify-center gap-2 border-none cursor-pointer transition-all ${
                      completedSteps.includes(currentStep.id)
                        ? 'bg-emerald-400/20 text-emerald-400 cursor-default'
                        : 'gradient-amber text-navy-900 hover:opacity-90'
                    }`}
                  >
                    {completedSteps.includes(currentStep.id) ? (
                      <>
                        <CheckCircle size={16} />
                        Completed
                      </>
                    ) : (
                      'Mark as Complete'
                    )}
                  </button>

                  {activeStep < voterJourneyData.length - 1 && (
                    <button
                      onClick={goNext}
                      className="flex-1 py-3 px-6 rounded-xl bg-navy-700/50 text-text-primary font-dm font-bold text-sm flex items-center justify-center gap-2 border border-navy-700/50 cursor-pointer hover:bg-navy-700/80 transition-colors"
                    >
                      Next Step
                      <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
