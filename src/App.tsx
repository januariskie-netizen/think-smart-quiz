/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, RotateCcw, CheckCircle2, Info, BrainCircuit } from 'lucide-react';

interface Answer {
  text: string;
  score: number;
}

interface Question {
  question: string;
  answers: Answer[];
  explanation: string;
  category?: string;
}

const QUESTIONS: Question[] = [
  {
    category: "Learning Strategy",
    question: "A student studies all night but still fails their conceptual exam the next day. Based on learning science, what is the most likely reason?",
    answers: [
      { text: "The test was designed to be too difficult", score: 0 },
      { text: "They prioritized memorization over deep understanding", score: 10 },
      { text: "The teacher used unfair grading metrics", score: 0 },
      { text: "They are inherently less capable in that subject", score: 0 },
    ],
    explanation: "Deep understanding involves connecting new information to existing knowledge. Cramming often leads to superficial memorization which fails when asked to apply concepts in new contexts."
  },
  {
    category: "Cognitive Skills",
    question: "In a world of rapidly evolving information, what is considered the most sustainable way to improve long-term learning outcomes?",
    answers: [
      { text: "Mastering speed-reading and memorization techniques", score: 0 },
      { text: "Regular practice of critical thinking and metacognition", score: 10 },
      { text: "Strictly following established textbooks without question", score: 0 },
      { text: "Focusing only on topics that are easy to understand", score: 0 },
    ],
    explanation: "Critical thinking allows you to evaluate information quality, while metacognition (thinking about your thinking) helps you identify gaps in your own understanding."
  },
  {
    category: "Problem Solving",
    question: "When faced with a complex problem you've never seen before, which approach typically leads to the most creative solution?",
    answers: [
      { text: "First principles thinking — breaking it down to its core truths", score: 10 },
      { text: "Looking for an exact step-by-step tutorial online", score: 0 },
      { text: "Giving up and waiting for someone else to solve it", score: 0 },
      { text: "Applying the first moderately similar solution you find", score: 0 },
    ],
    explanation: "First principles thinking helps you strip away assumptions and build a solution from the ground up, often leading to more innovative results than simple analogy."
  }
];

export default function App() {
  const [currentStep, setCurrentStep] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastSelectedScore, setLastSelectedScore] = useState(0);

  const handleStart = () => {
    setScore(0);
    setCurrentQuestionIdx(0);
    setCurrentStep('quiz');
  };

  const handleAnswer = (points: number) => {
    setLastSelectedScore(points);
    setScore(prev => prev + points);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setCurrentStep('result');
    }
  };

  const handleRestart = () => {
    setCurrentStep('start');
  };

  const progress = ((currentQuestionIdx) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-brand-bg md:bg-[radial-gradient(circle_at_50%_0%,rgba(90,90,64,0.05)_0%,transparent_50%)]">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-accent/5 rounded-full blur-3xl" />
      </div>

      <main className="w-full max-w-2xl relative">
        <AnimatePresence mode="wait">
          
          {/* Start Screen */}
          {currentStep === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center space-y-8"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-brand-accent/10 mb-2">
                <BrainCircuit className="w-10 h-10 text-brand-accent" />
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-brand-ink">
                  ThinkSmart <span className="italic text-brand-accent">Quiz</span>
                </h1>
                <p className="text-lg text-brand-ink/60 font-sans max-w-md mx-auto">
                  A cognitive challenge designed to test your understanding of deep learning, critical thinking, and problem-solving.
                </p>
              </div>
              <button
                id="start-quiz-button"
                onClick={handleStart}
                className="group relative inline-flex items-center gap-2 px-8 py-4 bg-brand-ink text-white rounded-full font-medium transition-all hover:pr-10 hover:bg-brand-accent active:scale-95"
              >
                Begin the Journal
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          )}

          {/* Quiz Screen */}
          {currentStep === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <header className="space-y-4">
                <div className="flex justify-between items-end text-sm">
                  <div className="space-y-1">
                    <p className="uppercase tracking-widest text-[10px] font-bold text-brand-accent/60">Stage {currentQuestionIdx + 1} of {QUESTIONS.length}</p>
                    <p className="font-medium text-brand-accent">{QUESTIONS[currentQuestionIdx].category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-brand-ink/40 font-mono text-xs">SCORE: {score.toString().padStart(3, '0')}</p>
                  </div>
                </div>
                <div className="h-1 w-full bg-brand-accent/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-brand-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </header>

              <section className="space-y-10">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight">
                  {QUESTIONS[currentQuestionIdx].question}
                </h2>

                <div className="grid gap-3">
                  {QUESTIONS[currentQuestionIdx].answers.map((answer, idx) => (
                    <button
                      key={idx}
                      id={`answer-${idx}`}
                      onClick={() => handleAnswer(answer.score)}
                      className="w-full text-left p-6 rounded-2xl border border-brand-ink/5 bg-white shadow-sm transition-all hover:border-brand-accent hover:shadow-md hover:-translate-y-0.5 active:scale-[0.99] group"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full border border-brand-ink/10 text-xs font-mono group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-white transition-colors">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-lg text-brand-ink font-medium leading-normal">
                          {answer.text}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </motion.div>
          )}

          {/* Result Screen */}
          {currentStep === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-10"
            >
              <div className="space-y-4">
                <p className="uppercase tracking-[0.2em] text-xs font-bold text-brand-accent/60">Assessment Complete</p>
                <h1 className="text-6xl font-serif font-bold text-brand-ink">
                  Well <span className="italic text-brand-accent">Analyzed.</span>
                </h1>
              </div>

              <div className="relative inline-block py-12 px-20 rounded-[3rem] bg-brand-ink text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent opacity-20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
                <p className="text-sm font-sans text-white/50 mb-1">Your Knowledge Score</p>
                <p className="text-7xl font-serif font-bold tracking-tight">
                  {score}<span className="text-2xl text-white/40 ml-1">pts</span>
                </p>
              </div>

              <div className="space-y-6 max-w-sm mx-auto">
                <p className="text-brand-ink/60 font-sans leading-relaxed">
                  {score >= 20 
                    ? "Exceptional. You demonstrate a profound grasp of how to approach learning and complex problems." 
                    : "A solid foundation. Continuing to prioritize understanding over rote memorization will yield great rewards."}
                </p>
                <button
                  id="restart-button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand-ink/10 font-medium hover:bg-brand-accent/5 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retake Assessment
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Feedback Overlay */}
      <AnimatePresence>
        {showFeedback && (
          <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:p-6 bg-brand-ink/40 backdrop-blur-sm">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-xl bg-white rounded-[2rem] p-8 pb-10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-accent overflow-hidden">
                <motion.div 
                  className="h-full bg-brand-accent brightness-125"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 4 }}
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-2xl ${lastSelectedScore > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {lastSelectedScore > 0 ? <CheckCircle2 className="w-6 h-6" /> : <Info className="w-6 h-6" />}
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-bold uppercase tracking-widest ${lastSelectedScore > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {lastSelectedScore > 0 ? 'Insightful Response' : 'Opportunity to Learn'}
                    </p>
                    <p className="text-xl font-serif font-bold text-brand-ink">
                      +{lastSelectedScore} Points
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-accent/50">Core Concept</p>
                  <p className="text-lg text-brand-ink leading-relaxed font-sans">
                    {QUESTIONS[currentQuestionIdx].explanation}
                  </p>
                </div>

                <button
                  id="next-question-button"
                  onClick={handleNext}
                  className="w-full py-4 bg-brand-ink text-white rounded-2xl font-medium transition-transform active:scale-95 hover:bg-brand-accent"
                >
                  {currentQuestionIdx < QUESTIONS.length - 1 ? "Next Perspective" : "Complete Assessment"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Branding */}
      <footer className="fixed bottom-6 text-brand-ink/20 text-[10px] uppercase tracking-[0.3em] font-bold pointer-events-none">
        ThinkSmart © 2026
      </footer>
    </div>
  );
}
