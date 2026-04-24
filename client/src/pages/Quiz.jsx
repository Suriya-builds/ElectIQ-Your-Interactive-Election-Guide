import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Trophy, RotateCcw, Share2, Flame, Timer, Zap, Brain, Target } from 'lucide-react';
import confetti from 'canvas-confetti';
import PageWrapper from '../components/PageWrapper';
import quizData from '../data/quiz';

const STORAGE_KEY = 'electiq-quiz-best';
const QUESTIONS_PER_QUIZ = 10;
const TIME_PER_QUESTION = 15; // seconds

const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

// Shuffle options within a question so correct answer lands at random position
function shuffleOptions(question) {
  const indices = [0, 1, 2, 3];
  const shuffled = shuffle(indices);
  const newOptions = shuffled.map(i => question.options[i]);
  const newCorrect = shuffled.indexOf(question.correct);
  return { ...question, options: newOptions, correct: newCorrect };
}

// Shuffle and pick N questions ensuring mix of difficulties
function pickQuestions(count) {
  const easy = quizData.filter(q => q.difficulty === 'easy');
  const medium = quizData.filter(q => q.difficulty === 'medium');
  const hard = quizData.filter(q => q.difficulty === 'hard');

  // Pick 3 easy, 4 medium, 3 hard for balanced difficulty
  const picked = [
    ...shuffle(easy).slice(0, 3),
    ...shuffle(medium).slice(0, 4),
    ...shuffle(hard).slice(0, 3),
  ];
  
  // Shuffle question order AND shuffle options within each question
  return shuffle(picked).slice(0, count).map(shuffleOptions);
}

const difficultyConfig = {
  easy: { label: 'Easy', color: 'bg-emerald-400/20 text-emerald-400', points: 10 },
  medium: { label: 'Medium', color: 'bg-amber-500/20 text-amber-500', points: 20 },
  hard: { label: 'Hard', color: 'bg-rose-400/20 text-rose-400', points: 30 },
};

const reactions = {
  correct: ['🔥 Nailed it!', '💪 Correct!', '🎯 Bullseye!', '⚡ Right on!', '🧠 Big brain!', '✨ Brilliant!'],
  wrong: ['😬 Not quite!', '❌ Oops!', '🤔 Close one!', '📚 Learn & grow!'],
  streak: ['🔥🔥 On fire!', '⚡ Unstoppable!', '🌟 Streak master!', '💥 Dominating!'],
};

function getRandomReaction(type) {
  const list = reactions[type];
  return list[Math.floor(Math.random() * list.length)];
}

export default function Quiz() {
  const [quizState, setQuizState] = useState('intro');
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [reaction, setReaction] = useState('');
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef(null);

  // Timer logic
  useEffect(() => {
    if (!timerActive || quizState !== 'question') return;
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [timerActive, currentQ, quizState]);

  const handleTimeUp = useCallback(() => {
    if (selectedAnswer !== null) return;
    setTimerActive(false);
    setSelectedAnswer(-1); // -1 means timed out
    setStreak(0);
    setReaction('⏰ Time\'s up!');

    const newAnswers = [...answers, { questionId: questions[currentQ]?.id, selected: -1, correct: false }];
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(prev => prev + 1);
        setSelectedAnswer(null);
        setTimeLeft(TIME_PER_QUESTION);
        setTimerActive(true);
        setReaction('');
      } else {
        finishQuiz(newAnswers);
      }
    }, 1500);
  }, [selectedAnswer, answers, currentQ, questions]);

  const handleStart = () => {
    const picked = pickQuestions(QUESTIONS_PER_QUIZ);
    setQuestions(picked);
    setQuizState('question');
    setCurrentQ(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setScore(0);
    setTotalPoints(0);
    setAnimatedScore(0);
    setStreak(0);
    setBestStreak(0);
    setTimeLeft(TIME_PER_QUESTION);
    setTimerActive(true);
    setReaction('');
  };

  const finishQuiz = (finalAnswers) => {
    setQuizState('results');
    setTimerActive(false);
    clearInterval(timerRef.current);
    
    const finalScore = finalAnswers.filter(a => a.correct).length;
    const stored = localStorage.getItem(STORAGE_KEY);
    const best = stored ? JSON.parse(stored) : 0;
    if (finalScore > best) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(finalScore));
    }

    if (finalScore >= 8) {
      setTimeout(() => {
        confetti({
          particleCount: 250,
          spread: 120,
          origin: { y: 0.4 },
          colors: ['#F59E0B', '#34D399', '#F1F5F9', '#FBBF24', '#FF6B6B'],
        });
      }, 500);
    }
  };

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setTimerActive(false);
    clearInterval(timerRef.current);

    const q = questions[currentQ];
    const isCorrect = index === q.correct;
    const newAnswers = [...answers, { questionId: q.id, selected: index, correct: isCorrect }];
    setAnswers(newAnswers);

    if (isCorrect) {
      const newStreak = streak + 1;
      setScore(prev => prev + 1);
      setStreak(newStreak);
      if (newStreak > bestStreak) setBestStreak(newStreak);
      
      // Bonus points for speed + streak
      const timeBonus = Math.floor(timeLeft * 1.5);
      const streakBonus = newStreak >= 3 ? 15 : newStreak >= 2 ? 5 : 0;
      const basePoints = difficultyConfig[q.difficulty].points;
      setTotalPoints(prev => prev + basePoints + timeBonus + streakBonus);
      
      setReaction(newStreak >= 3 ? getRandomReaction('streak') : getRandomReaction('correct'));
    } else {
      setStreak(0);
      setReaction(getRandomReaction('wrong'));
    }

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(prev => prev + 1);
        setSelectedAnswer(null);
        setTimeLeft(TIME_PER_QUESTION);
        setTimerActive(true);
        setReaction('');
      } else {
        finishQuiz(newAnswers);
      }
    }, 1500);
  };

  // Animated score counter for results
  useEffect(() => {
    if (quizState === 'results') {
      const finalScore = answers.filter(a => a.correct).length;
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        setAnimatedScore(current);
        if (current >= finalScore) clearInterval(interval);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [quizState]);

  const finalScore = answers.filter(a => a.correct).length;
  const percentage = questions.length ? Math.round((finalScore / questions.length) * 100) : 0;
  const grade = finalScore >= 8 ? { label: 'Democracy Champion 🏆', color: 'text-amber-500', emoji: '🏆' }
    : finalScore >= 6 ? { label: 'Civic Star ⭐', color: 'text-emerald-400', emoji: '⭐' }
    : finalScore >= 4 ? { label: 'Rising Voter 📈', color: 'text-sky-400', emoji: '📈' }
    : { label: 'Keep Learning 📚', color: 'text-purple-400', emoji: '📚' };

  const shareScore = () => {
    const text = `🇮🇳 I scored ${finalScore}/${questions.length} (${totalPoints} pts) on the ElectIQ India Election Quiz! ${grade.label} — Think you can beat me?`;
    navigator.clipboard.writeText(text);
    alert('Score copied to clipboard!');
  };

  const letters = ['A', 'B', 'C', 'D'];
  const timerColor = timeLeft <= 3 ? 'text-red-400' : timeLeft <= 7 ? 'text-amber-500' : 'text-emerald-400';
  const timerRingColor = timeLeft <= 3 ? 'stroke-red-400' : timeLeft <= 7 ? 'stroke-amber-500' : 'stroke-emerald-400';

  return (
    <PageWrapper>
      <section className="py-12 sm:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {/* INTRO SCREEN */}
            {quizState === 'intro' && (
              <motion.div
                key="intro"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-xl mx-auto text-center"
              >
                <div className="w-20 h-20 rounded-2xl gradient-amber flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">🧠</span>
                </div>
                <h1 className="font-sora font-extrabold text-3xl sm:text-4xl text-text-primary mb-4">
                  Election Knowledge <span className="gradient-amber-text">Quiz</span>
                </h1>
                <p className="text-text-muted text-lg mb-2">
                  Test your understanding of the Indian election process.
                </p>
                <p className="text-text-muted text-sm mb-6">
                  30 questions in the pool — 10 random picks every time! 🎲
                </p>
                
                <div className="flex flex-wrap items-center justify-center gap-4 text-text-muted text-sm mb-8">
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800/60 border border-navy-700/30">
                    <Brain size={14} className="text-amber-500" /> 10 Questions
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800/60 border border-navy-700/30">
                    <Timer size={14} className="text-amber-500" /> {TIME_PER_QUESTION}s per question
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800/60 border border-navy-700/30">
                    <Flame size={14} className="text-amber-500" /> Streak bonuses
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-800/60 border border-navy-700/30">
                    <Zap size={14} className="text-amber-500" /> Speed bonus
                  </span>
                </div>

                {/* Difficulty Legend */}
                <div className="flex items-center justify-center gap-3 mb-8">
                  {Object.entries(difficultyConfig).map(([key, val]) => (
                    <span key={key} className={`px-3 py-1 rounded-full text-xs font-semibold ${val.color}`}>
                      {val.label} (+{val.points} pts)
                    </span>
                  ))}
                </div>

                <button
                  onClick={handleStart}
                  className="px-10 py-4 rounded-xl gradient-amber text-navy-900 font-sora font-bold text-lg border-none cursor-pointer hover:opacity-90 transition-opacity shadow-lg"
                >
                  🚀 Start Quiz
                </button>

                {localStorage.getItem(STORAGE_KEY) && (
                  <p className="text-text-muted text-sm mt-6">
                    🏅 Your best: {JSON.parse(localStorage.getItem(STORAGE_KEY))}/{QUESTIONS_PER_QUIZ}
                  </p>
                )}
              </motion.div>
            )}

            {/* QUESTION SCREEN */}
            {quizState === 'question' && questions[currentQ] && (
              <motion.div
                key={`question-${currentQ}`}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.3 }}
                className="max-w-3xl mx-auto"
              >
                {/* Reaction Toast - top right, out of the way */}
                <AnimatePresence>
                  {reaction && (
                    <motion.div
                      initial={{ opacity: 0, x: 50, scale: 0.8 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 50, scale: 0.8 }}
                      className="fixed top-20 right-6 z-50 px-4 py-2.5 rounded-xl bg-navy-800 border border-navy-700/50 shadow-xl"
                    >
                      <span className="text-base font-bold whitespace-nowrap">{reaction}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Header Row */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-text-muted text-sm font-medium">
                      Question {currentQ + 1} of {questions.length}
                    </span>
                    {streak >= 2 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold"
                      >
                        <Flame size={11} /> {streak}
                      </motion.span>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-text-muted text-sm">
                      {Math.round((currentQ / questions.length) * 100)}% completed
                    </span>
                    {/* Timer */}
                    <div className="relative w-10 h-10 flex items-center justify-center">
                      <svg className="absolute inset-0 w-10 h-10 -rotate-90" viewBox="0 0 40 40">
                        <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-navy-700/50" />
                        <circle
                          cx="20" cy="20" r="16" fill="none" strokeWidth="2.5"
                          className={timerRingColor}
                          strokeDasharray={`${(timeLeft / TIME_PER_QUESTION) * 100.5} 100.5`}
                          strokeLinecap="round"
                          style={{ transition: 'stroke-dasharray 0.3s ease' }}
                        />
                      </svg>
                      <span className={`font-sora font-bold text-xs ${timerColor}`}>{timeLeft}</span>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-10">
                  <div className="w-full h-1.5 bg-navy-700/50 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full gradient-amber rounded-full"
                      initial={{ width: `${(currentQ / questions.length) * 100}%` }}
                      animate={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Question */}
                <h2 className="font-sora font-extrabold text-2xl sm:text-3xl md:text-4xl text-text-primary mb-10 leading-snug">
                  {questions[currentQ].question}
                </h2>

                {/* 2x2 Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {questions[currentQ].options.map((option, i) => {
                    const isSelected = selectedAnswer === i;
                    const isCorrect = i === questions[currentQ].correct;
                    const showResult = selectedAnswer !== null;

                    let bgClass = 'bg-navy-800/60 border-navy-700/40 hover:border-amber-500/40 hover:bg-navy-800/80';
                    if (showResult) {
                      if (isCorrect) bgClass = 'bg-emerald-400/10 border-emerald-400/50';
                      else if (isSelected && !isCorrect) bgClass = 'bg-danger/10 border-danger/50';
                      else bgClass = 'bg-navy-800/30 border-navy-700/20 opacity-40';
                    }

                    return (
                      <motion.button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        disabled={selectedAnswer !== null}
                        whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                        whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                        className={`text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 cursor-pointer font-dm ${bgClass} ${
                          selectedAnswer !== null ? 'cursor-default' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {showResult && (isCorrect || (isSelected && !isCorrect)) && (
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                              isCorrect ? 'bg-emerald-400' : 'bg-danger'
                            }`}>
                              {isCorrect ? <CheckCircle size={14} className="text-navy-900" /> : <XCircle size={14} className="text-white" />}
                            </span>
                          )}
                          <span className={`text-sm sm:text-base font-medium ${
                            showResult && isCorrect ? 'text-emerald-400' :
                            showResult && isSelected && !isCorrect ? 'text-danger' :
                            'text-text-primary'
                          }`}>
                            {option}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Explanation after answer */}
                <AnimatePresence>
                  {selectedAnswer !== null && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-5 p-4 rounded-xl bg-navy-800/40 border border-navy-700/30"
                    >
                      <p className="text-text-muted text-sm leading-relaxed m-0">
                        💡 {questions[currentQ].explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom stats bar */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-navy-700/20">
                  <span className="text-text-muted text-xs flex items-center gap-1.5">
                    <Target size={12} className="text-amber-500" />
                    {score} correct
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${difficultyConfig[questions[currentQ].difficulty].color}`}>
                    {difficultyConfig[questions[currentQ].difficulty].label}
                  </span>
                  <span className="text-amber-500 text-xs font-bold flex items-center gap-1.5">
                    <Zap size={12} />
                    {totalPoints} pts
                  </span>
                </div>
              </motion.div>
            )}

            {/* RESULTS SCREEN */}
            {quizState === 'results' && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
              >
                {/* Score Display */}
                <div className="text-center mb-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                    className="w-32 h-32 rounded-full border-4 border-amber-500 flex items-center justify-center mx-auto mb-6"
                  >
                    <div>
                      <span className="font-sora font-extrabold text-4xl text-text-primary">{animatedScore}</span>
                      <span className="text-text-muted text-lg">/{questions.length}</span>
                    </div>
                  </motion.div>

                  <p className="text-text-muted text-lg mb-1">{percentage}% correct</p>
                  <h2 className={`font-sora font-bold text-2xl ${grade.color} mb-4`}>{grade.label}</h2>
                  
                  {/* Stats Pills */}
                  <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-sm font-semibold">
                      <Zap size={14} /> {totalPoints} points
                    </span>
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 text-orange-400 text-sm font-semibold">
                      <Flame size={14} /> Best streak: {bestStreak}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
                  <button
                    onClick={handleStart}
                    className="px-8 py-3 rounded-xl gradient-amber text-navy-900 font-dm font-bold text-sm flex items-center justify-center gap-2 border-none cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <RotateCcw size={16} /> 🎲 New Questions
                  </button>
                  <button
                    onClick={shareScore}
                    className="px-8 py-3 rounded-xl bg-navy-800/60 text-text-primary font-dm font-bold text-sm flex items-center justify-center gap-2 border border-navy-700/50 cursor-pointer hover:bg-navy-700/80 transition-colors"
                  >
                    <Share2 size={16} /> Share My Score
                  </button>
                </div>

                {/* Results Breakdown */}
                <h3 className="font-sora font-semibold text-text-primary text-lg mb-4">Results Breakdown</h3>
                <div className="space-y-4">
                  {questions.map((q, i) => {
                    const userAnswer = answers[i];
                    const isCorrect = userAnswer?.correct;
                    const timedOut = userAnswer?.selected === -1;

                    return (
                      <motion.div
                        key={q.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`p-4 rounded-xl border ${
                          isCorrect ? 'bg-emerald-400/5 border-emerald-400/20' : 'bg-danger/5 border-danger/20'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isCorrect ? 'bg-emerald-400' : 'bg-danger'
                          }`}>
                            {isCorrect ? <CheckCircle size={14} className="text-navy-900" /> : <XCircle size={14} className="text-white" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start gap-2 mb-1">
                              <p className="text-text-primary text-sm font-medium m-0 flex-1">{q.question}</p>
                              <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold shrink-0 ${difficultyConfig[q.difficulty].color}`}>
                                {difficultyConfig[q.difficulty].label}
                              </span>
                            </div>
                            {!isCorrect && (
                              <p className="text-danger text-xs mb-1 m-0">
                                {timedOut ? '⏰ Timed out' : `Your answer: ${q.options[userAnswer?.selected]}`}
                              </p>
                            )}
                            <p className="text-emerald-400 text-xs mb-2 m-0">
                              Correct: {q.options[q.correct]}
                            </p>
                            <p className="text-text-muted text-xs m-0 leading-relaxed">{q.explanation}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </PageWrapper>
  );
}
