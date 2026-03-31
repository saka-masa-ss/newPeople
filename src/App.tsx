import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Zap, 
  Lock, 
  AlertTriangle, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight, 
  Trophy,
  Brain,
  Wind,
  Terminal,
  Cpu,
  MessageSquare,
  Palette,
  Home
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COURSES, Chapter, SubSection } from './constants';
import { cn } from './lib/utils';

// --- Types ---
type AppState = 'auth' | 'intro' | 'learning' | 'breakdown' | 'complete';

// --- Sub-Components ---
const AuthScreen = ({ onAuthenticate }: { onAuthenticate: (pass: string) => void }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '4120') {
      onAuthenticate(password);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="min-h-screen bg-tactical-bg text-tactical-text flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(0,242,255,0.05)_0%,_transparent_70%)]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-10 w-full max-w-md relative z-10 border-tactical-cyan/20"
      >
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-tactical-cyan/10 border border-tactical-cyan/30 flex items-center justify-center shadow-[0_0_30px_rgba(0,242,255,0.1)]">
            <Lock className="text-tactical-cyan" size={32} />
          </div>
          
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-display font-bold tracking-tighter italic text-tactical-text">
              RESTRICTED ACCESS
            </h1>
            <p className="text-[10px] font-mono text-tactical-muted uppercase tracking-[0.2em]">
              Enter Authorization Code to Proceed
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••"
                className={cn(
                  "w-full bg-black/40 border rounded-xl px-4 py-4 text-center text-2xl font-mono tracking-[0.5em] focus:outline-none transition-all",
                  error ? "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]" : "border-tactical-cyan/30 focus:border-tactical-cyan shadow-[0_0_20px_rgba(0,242,255,0.05)]"
                )}
                autoFocus
              />
              {error && (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute -bottom-6 left-0 w-full text-center text-[10px] font-mono text-red-500 uppercase tracking-widest"
                >
                  Invalid Credentials
                </motion.p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-4 bg-tactical-cyan text-black font-bold rounded-xl shadow-[0_0_30px_rgba(0,242,255,0.3)] hover:shadow-[0_0_40px_rgba(0,242,255,0.4)] transition-all uppercase tracking-widest text-sm"
            >
              Authorize
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
const ProgressBar = ({ xp, level }: { xp: number; level: number }) => (
  <div className="fixed top-0 left-0 w-full h-1 bg-tactical-bg/50 z-50">
    <motion.div 
      className="h-full bg-tactical-cyan"
      style={{ boxShadow: '0 0 10px var(--accent-primary)' }}
      initial={{ width: 0 }}
      animate={{ width: `${(xp / (level * 100)) * 100}%` }}
    />
  </div>
);

const Sidebar = ({ 
  isMenuOpen, 
  setIsMenuOpen, 
  currentCourseIdx, 
  currentChapterIdx, 
  currentSubIdx, 
  setCurrentCourseIdx, 
  setCurrentChapterIdx, 
  setCurrentSubIdx, 
  setShowQuiz, 
  setState 
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  currentCourseIdx: number;
  currentChapterIdx: number;
  currentSubIdx: number;
  setCurrentCourseIdx: (idx: number) => void;
  setCurrentChapterIdx: (idx: number) => void;
  setCurrentSubIdx: (idx: number) => void;
  setShowQuiz: (show: boolean) => void;
  setState: (state: AppState) => void;
}) => (
  <AnimatePresence>
    {isMenuOpen && (
      <>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
        />
        <motion.div 
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          className="fixed top-0 left-0 h-full w-80 glass-panel z-50 p-6 overflow-y-auto custom-scrollbar"
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <Terminal size={20} className="text-tactical-cyan" />
              <h2 className="text-xl font-display font-bold tracking-tighter text-tactical-text italic">INDEX <span className="text-[10px] font-mono opacity-50 ml-2">/ 目次</span></h2>
            </div>
            <button onClick={() => setIsMenuOpen(false)} className="text-tactical-muted hover:text-tactical-text transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="space-y-10">
            {COURSES.map((course, coIdx) => (
              <div key={course.id} className="space-y-4">
                <div className="flex items-center gap-2 px-3 py-2 bg-tactical-text/5 rounded-lg border border-tactical-text/10">
                  {course.id.startsWith('guide') ? <Shield size={14} className="text-tactical-cyan" /> : 
                   course.id === 'special-reading' ? <Brain size={14} className="text-tactical-amber" /> :
                   <MessageSquare size={14} className="text-tactical-purple" />}
                  <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-tactical-text">
                    {course.title}
                  </h2>
                </div>
                
                <div className="space-y-6 pl-2">
                  {course.chapters.map((ch, cIdx) => (
                    <div key={ch.id} className="space-y-2">
                      <h3 className={cn(
                        "text-[10px] font-bold uppercase tracking-widest text-tactical-muted",
                        currentCourseIdx === coIdx && currentChapterIdx === cIdx && "text-tactical-cyan"
                      )}>
                        {ch.title}
                      </h3>
                      <div className="space-y-1 pl-2 border-l border-tactical-text/10">
                        {ch.subSections.map((sub, sIdx) => (
                          <button
                            key={sub.id}
                            onClick={() => {
                              setCurrentCourseIdx(coIdx);
                              setCurrentChapterIdx(cIdx);
                              setCurrentSubIdx(sIdx);
                              setShowQuiz(false);
                              setIsMenuOpen(false);
                              setState('learning');
                            }}
                            className={cn(
                              "block w-full text-left text-xs py-2 px-3 rounded-lg transition-all",
                              currentCourseIdx === coIdx && currentChapterIdx === cIdx && currentSubIdx === sIdx 
                                ? "bg-tactical-text/10 text-tactical-text font-medium shadow-[0_0_15px_rgba(255,255,255,0.05)]" 
                                : "text-tactical-muted hover:text-tactical-text hover:bg-tactical-text/5"
                            )}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] opacity-30">{sub.id}</span>
                              <span className="truncate">{sub.title}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

const CharacterDisplay = ({ state, showQuiz, answeredCorrectly }: { state: AppState; showQuiz: boolean; answeredCorrectly: boolean | null }) => {
  let charType: 'explanation' | 'correct' | 'incorrect' = 'explanation';
  
  if (state === 'complete') {
    charType = 'correct';
  } else if (state === 'learning') {
    if (showQuiz) {
      if (answeredCorrectly === true) charType = 'correct';
      else if (answeredCorrectly === false) charType = 'incorrect';
      else charType = 'explanation';
    } else {
      charType = 'explanation';
    }
  }

  const images = {
    explanation: 'Picture/fixed_setumei_hiroyuki.png',
    correct: 'Picture/fixed_sitarigawo_hiroyuki.png',
    incorrect: 'Picture/fixed_doui_hiroyuki.png'
  };

  const bgColors = {
    explanation: 'bg-tactical-cyan/15',
    correct: 'bg-tactical-emerald/25',
    incorrect: 'bg-red-500/15'
  };

  return (
    <div className="fixed bottom-16 right-8 z-40 pointer-events-none flex items-end justify-end">
      <div className="relative flex items-center justify-center">
        <motion.div 
          key={`bg-${charType}`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn(
            "absolute w-[140%] h-[140%] rounded-full blur-3xl transition-colors duration-500",
            bgColors[charType]
          )}
        />
        <motion.img
          key={`char-${charType}`}
          src={`/${images[charType]}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="relative z-10 w-[20vw] max-w-[280px] min-w-[180px] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          alt="Character"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('is_authenticated') === 'true';
  });
  const [state, setState] = useState<AppState>(() => {
    return sessionStorage.getItem('is_authenticated') === 'true' ? 'intro' : 'auth';
  });
  const [currentCourseIdx, setCurrentCourseIdx] = useState(0);
  const [currentChapterIdx, setCurrentChapterIdx] = useState(0);
  const [currentSubIdx, setCurrentSubIdx] = useState(0);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [progress, setProgress] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light' | 'gothic' | 'modern' | 'japonism'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const cycleTheme = useCallback(() => {
    const themes: ('dark' | 'light' | 'gothic' | 'modern' | 'japonism')[] = ['dark', 'light', 'gothic', 'modern', 'japonism'];
    const nextIndex = (themes.indexOf(theme) + 1) % themes.length;
    setTheme(themes[nextIndex]);
  }, [theme]);

  const currentCourse = useMemo(() => COURSES[currentCourseIdx], [currentCourseIdx]);
  const currentChapter = useMemo(() => currentCourse.chapters[currentChapterIdx], [currentCourse, currentChapterIdx]);
  const currentSub = useMemo(() => currentChapter.subSections[currentSubIdx], [currentChapter, currentSubIdx]);

  const guideCourses = useMemo(() => COURSES.filter(c => c.id.startsWith('guide')), []);
  const specialCourses = useMemo(() => COURSES.filter(c => c.id === 'communication' || c.id === 'special-reading'), []);

  // --- Logic ---
  useEffect(() => {
    const total = currentChapter.subSections.length;
    setProgress(((currentSubIdx + 1) / total) * 100);
    setSelectedOption(null);
  }, [currentSubIdx, currentChapter]);

  const triggerReward = useCallback(() => {
    if (theme === 'japonism') {
      // Sakura (Cherry Blossom) effect
      const duration = 3 * 1000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0 },
          colors: ['#FFB7C5', '#FFC0CB', '#FFFFFF'],
          gravity: 0.8,
          scalar: 0.7,
          drift: 0.5
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0 },
          colors: ['#FFB7C5', '#FFC0CB', '#FFFFFF'],
          gravity: 0.8,
          scalar: 0.7,
          drift: -0.5
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    } else {
      // Classic Confetti Cannon (Party Cracker)
      const count = 200;
      const defaults = {
        origin: { y: 0.7 }
      };

      const fire = (particleRatio: number, opts: any) => {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        });
      };

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
      });
      fire(0.2, {
        spread: 60,
      });
      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
      });
      fire(0.1, {
        spread: 120,
        startVelocity: 45,
      });
    }

    setXp(prev => {
      const newXp = prev + 50;
      if (newXp >= level * 100) {
        setLevel(l => l + 1);
        return newXp - (level * 100);
      }
      return newXp;
    });
  }, [level, theme]);

  const handleNext = useCallback(() => {
    if (currentSub.quiz && !showQuiz) {
      setShowQuiz(true);
      return;
    }

    if (currentSubIdx < currentChapter.subSections.length - 1) {
      setCurrentSubIdx(prev => prev + 1);
      setShowQuiz(false);
      setAnsweredCorrectly(null);
    } else if (currentChapterIdx < currentCourse.chapters.length - 1) {
      // Skip Breakdown phase for special-reading course
      if (currentCourse.id === 'special-reading') {
        setCurrentChapterIdx(prev => prev + 1);
        setCurrentSubIdx(0);
        setShowQuiz(false);
        setAnsweredCorrectly(null);
      } else {
        setState('breakdown');
      }
    } else {
      setState('complete');
    }
  }, [currentSub, showQuiz, currentSubIdx, currentChapter, currentChapterIdx, currentCourse, setState]);

  const handleQuizAnswer = useCallback((idx: number) => {
    setSelectedOption(idx);
    if (idx === currentSub.quiz?.correctIndex) {
      setAnsweredCorrectly(true);
      triggerReward();
    } else {
      setAnsweredCorrectly(false);
    }
  }, [currentSub.quiz, triggerReward]);

  const handleBack = useCallback(() => {
    if (showQuiz) {
      setShowQuiz(false);
      setAnsweredCorrectly(null);
      setSelectedOption(null);
      return;
    }

    if (currentSubIdx > 0) {
      setCurrentSubIdx(prev => prev - 1);
      setAnsweredCorrectly(null);
      setSelectedOption(null);
    } else if (currentChapterIdx > 0) {
      const prevChapterIdx = currentChapterIdx - 1;
      const prevChapter = currentCourse.chapters[prevChapterIdx];
      setCurrentChapterIdx(prevChapterIdx);
      setCurrentSubIdx(prevChapter.subSections.length - 1);
      setAnsweredCorrectly(null);
      setSelectedOption(null);
    }
  }, [showQuiz, currentSubIdx, currentChapterIdx, currentCourse]);

  const startLearning = useCallback(() => setState('learning'), [setState]);

  const resetStats = useCallback(() => {
    setXp(0);
    setLevel(1);
    setCurrentCourseIdx(0);
    setCurrentChapterIdx(0);
    setCurrentSubIdx(0);
    setProgress(0);
    setShowQuiz(false);
    setAnsweredCorrectly(null);
    setSelectedOption(null);
    setShowResetConfirm(false);
  }, []);

  const handleAuthenticate = useCallback((pass: string) => {
    if (pass === '4120') {
      setIsAuthenticated(true);
      sessionStorage.setItem('is_authenticated', 'true');
      setState('intro');
    }
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('is_authenticated');
    setState('auth');
  }, []);

  // --- Inactivity Timer ---
  useEffect(() => {
    if (!isAuthenticated) return;

    let timeoutId: NodeJS.Timeout;

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        logout();
      }, 30 * 60 * 1000); // 30 minutes
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(event => document.addEventListener(event, resetTimer));

    resetTimer();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      events.forEach(event => document.removeEventListener(event, resetTimer));
    };
  }, [isAuthenticated, logout]);

  const finishBreakdown = useCallback(() => {
    setCurrentChapterIdx(prev => prev + 1);
    setCurrentSubIdx(0);
    setShowQuiz(false);
    setAnsweredCorrectly(null);
    setState('learning');
  }, [setState]);

  // --- Render Helpers ---
  const renderProgressBar = () => <ProgressBar xp={xp} level={level} />;
  const renderSidebar = () => (
    <Sidebar 
      isMenuOpen={isMenuOpen}
      setIsMenuOpen={setIsMenuOpen}
      currentCourseIdx={currentCourseIdx}
      currentChapterIdx={currentChapterIdx}
      currentSubIdx={currentSubIdx}
      setCurrentCourseIdx={setCurrentCourseIdx}
      setCurrentChapterIdx={setCurrentChapterIdx}
      setCurrentSubIdx={setCurrentSubIdx}
      setShowQuiz={setShowQuiz}
      setState={setState}
    />
  );
  const renderCharacter = () => <CharacterDisplay state={state} showQuiz={showQuiz} answeredCorrectly={answeredCorrectly} />;

  if (state === 'auth' || !isAuthenticated) {
    return <AuthScreen onAuthenticate={handleAuthenticate} />;
  }

  if (state === 'intro') {
    return (
      <div className="min-h-screen bg-tactical-bg text-tactical-text flex flex-col items-center justify-center p-6 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(0,242,255,0.1)_0%,_transparent_70%)]" />
        
        {/* Reset Button - Top Right */}
        <div className="absolute top-8 right-8 z-20">
          {!showResetConfirm ? (
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowResetConfirm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-500/30 text-red-400 text-[10px] font-mono uppercase tracking-widest transition-all hover:border-red-500/50"
            >
              <Zap size={14} className="rotate-180" />
              Reset Data
            </motion.button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest mr-2">Sure?</span>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
                whileTap={{ scale: 0.95 }}
                onClick={resetStats}
                className="px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/50 text-red-400 text-[10px] font-bold uppercase tracking-widest"
              >
                Yes
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowResetConfirm(false)}
                className="px-3 py-1.5 rounded-lg border border-white/10 text-tactical-muted text-[10px] font-bold uppercase tracking-widest"
              >
                No
              </motion.button>
            </div>
          )}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center space-y-12 max-w-4xl w-full"
        >
          <div className="space-y-6">
            <div className="flex justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="p-6 border border-tactical-cyan/20 rounded-full relative"
              >
                <div className="absolute inset-0 border-t-2 border-tactical-cyan rounded-full animate-spin" style={{ animationDuration: '3s' }} />
                <Shield size={64} className="text-tactical-cyan" />
              </motion.div>
            </div>
            <div className="space-y-2">
              <h1 className="text-7xl md:text-9xl font-display font-black tracking-tighter uppercase italic leading-none text-tactical-text">
                CYBER<br/><span className="text-tactical-cyan">AWAKENING</span>
              </h1>
              <p className="text-tactical-muted font-mono tracking-[0.5em] text-[10px] uppercase">
                サイバー・アウェイクニング / Tactical Onboarding Protocol v2.5.0
              </p>
            </div>
          </div>

          <div className="space-y-6 max-w-6xl mx-auto">
            {/* Row 1: Guides */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {guideCourses.map((course) => {
                const idx = COURSES.findIndex(c => c.id === course.id);
                const protocolNum = (idx + 1).toString().padStart(2, '0');
                const colorClass = "text-tactical-cyan";
                const bgColorClass = "bg-tactical-cyan/10 group-hover:bg-tactical-cyan/20";
                const borderColorClass = "hover:border-tactical-cyan/50";
                const Icon = Shield;
                const protocolLabel = "Guide Protocol";
                const protocolSub = "/ 新入社員ガイド";
                const description = "新入社員として必要なITリテラシーとセキュリティの基礎知識を習得します。";

                return (
                  <motion.button
                    key={course.id}
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setCurrentCourseIdx(idx); startLearning(); }}
                    className={cn("group p-8 glass-panel text-left transition-all", borderColorClass)}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className={cn("p-3 rounded-xl transition-colors", bgColorClass)}>
                        <Icon size={24} className={colorClass} />
                      </div>
                      <span className="text-[10px] font-mono text-tactical-muted">PROTOCOL_{protocolNum}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold uppercase tracking-tight mb-2 text-tactical-text">
                      {course.title}
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn("text-[9px] font-mono tracking-widest uppercase", colorClass + "/80")}>{protocolLabel}</span>
                        <span className="text-[9px] text-tactical-muted font-sans tracking-wider">{protocolSub}</span>
                      </div>
                    </h3>
                    <p className="text-[11px] text-tactical-muted font-light leading-relaxed">{description}</p>
                  </motion.button>
                );
              })}
            </div>

            {/* Row 2: Communication & Special Reading */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {specialCourses.map((course) => {
                const idx = COURSES.findIndex(c => c.id === course.id);
                const protocolNum = (idx + 1).toString().padStart(2, '0');
                const isSpecial = course.id === 'special-reading';
                
                const colorClass = isSpecial ? "text-tactical-amber" : "text-tactical-purple";
                const bgColorClass = isSpecial ? "bg-tactical-amber/10 group-hover:bg-tactical-amber/20" : "bg-tactical-purple/10 group-hover:bg-tactical-purple/20";
                const borderColorClass = isSpecial ? "hover:border-tactical-amber/50" : "hover:border-tactical-purple/50";
                const Icon = isSpecial ? Brain : MessageSquare;
                const protocolLabel = isSpecial ? "Special Reading" : "Comm Protocol";
                const protocolSub = isSpecial ? "/ ITセキュリティ事件簿" : "/ コミュニケーション・プロトコル";
                const description = isSpecial 
                  ? "実際に発生した重大なITインシデントや炎上事例を振り返るケーススタディ。セキュリティルールの背景にある現実の脅威を学びます。"
                  : "円滑な意思疎通とプロフェッショナルな対話スキルの習得。組織内での合意形成と伝達技術を学びます。";

                return (
                  <motion.button
                    key={course.id}
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { setCurrentCourseIdx(idx); startLearning(); }}
                    className={cn("group p-8 glass-panel text-left transition-all", borderColorClass)}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className={cn("p-3 rounded-xl transition-colors", bgColorClass)}>
                        <Icon size={24} className={colorClass} />
                      </div>
                      <span className="text-[10px] font-mono text-tactical-muted">PROTOCOL_{protocolNum}</span>
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-2 text-tactical-text">
                      {course.title}
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn("text-[9px] font-mono tracking-widest uppercase", colorClass + "/80")}>{protocolLabel}</span>
                        <span className="text-[9px] text-tactical-muted font-sans tracking-wider">{protocolSub}</span>
                      </div>
                    </h3>
                    <p className="text-xs text-tactical-muted font-light leading-relaxed">{description}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
        
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>
    );
  }

  if (state === 'breakdown') {
    return (
      <div className="min-h-screen bg-tactical-bg text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(139,92,246,0.05)_0%,_transparent_70%)]"
        />
        <div className="relative z-10 text-center space-y-12 max-w-2xl w-full">
          <motion.div
            animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="flex justify-center"
          >
            <div className="p-8 glass-panel rounded-full border-tactical-purple/30">
              <Wind size={80} className="text-tactical-purple opacity-50" />
            </div>
          </motion.div>
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-display font-bold tracking-[0.3em] uppercase text-tactical-purple">System Cooling <span className="text-xs text-tactical-purple/60 tracking-[0.5em]">システム・クーリング</span></h2>
              <div className="w-24 h-1 bg-tactical-purple/30 mx-auto rounded-full" />
            </div>
            <p className="text-tactical-text leading-relaxed font-serif italic text-xl md:text-2xl px-8">
              "コミュニケーションは技術ではなく、心の在り方です。一度深呼吸をして、これまでの学びを脳に定着させましょう。"
            </p>
          </div>
          <div className="pt-8">
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(139,92,246,0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={finishBreakdown}
              className="px-12 py-4 text-sm font-display font-bold uppercase tracking-[0.3em] text-tactical-purple glass-panel border-tactical-purple/20 hover:bg-tactical-purple/10 transition-all"
            >
              Resume Protocol / 再開
            </motion.button>
          </div>
        </div>
        {renderCharacter()}
      </div>
    );
  }

  if (state === 'complete') {
    return (
      <div className="min-h-screen bg-tactical-bg text-tactical-text flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="max-w-2xl w-full glass-panel p-16 text-center space-y-12"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-tactical-amber/20 blur-3xl rounded-full"
            />
            <Trophy size={120} className="text-tactical-amber relative z-10" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-display font-black italic uppercase tracking-tighter leading-none text-tactical-text">Mission<br/><span className="text-tactical-amber">Accomplished</span></h1>
            <p className="text-tactical-muted font-mono text-[10px] tracking-widest uppercase">ミッション完了 / All protocol nodes successfully integrated</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 bg-tactical-text/5 rounded-2xl border border-tactical-text/10">
              <p className="text-[10px] font-mono text-tactical-muted uppercase tracking-widest mb-1">Final Level / 最終レベル</p>
              <p className="text-4xl font-display font-bold text-tactical-cyan">LVL {level}</p>
            </div>
            <div className="p-6 bg-tactical-text/5 rounded-2xl border border-tactical-text/10">
              <p className="text-[10px] font-mono text-tactical-muted uppercase tracking-widest mb-1">Experience Points / 獲得経験値</p>
              <p className="text-4xl font-display font-bold text-tactical-cyan">{xp} XP</p>
            </div>
          </div>

          <div className="pt-8">
            <button 
              onClick={() => setState('intro')}
              className="w-full py-5 glass-panel border-tactical-text/10 hover:bg-tactical-text hover:text-tactical-bg transition-all font-display font-bold uppercase tracking-[0.3em] text-sm"
            >
              Return to Base / 初期画面に戻る
            </button>
          </div>
        </motion.div>
        {renderCharacter()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tactical-bg text-tactical-text font-sans selection:bg-tactical-cyan selection:text-black">
      {renderProgressBar()}
      {renderSidebar()}

      <nav className="fixed top-0 left-0 w-full h-20 glass-panel z-30 flex items-center justify-between px-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-3 hover:bg-tactical-text/5 rounded-xl transition-all flex items-center gap-3 group border border-transparent hover:border-tactical-text/10"
          >
            <Menu size={20} className="text-tactical-cyan" />
            <div className="hidden sm:block text-left">
              <p className="text-[10px] font-mono text-tactical-muted uppercase tracking-widest leading-none mb-1">Active Protocol / 実行中</p>
              <p className="text-xs font-display font-bold tracking-widest uppercase text-tactical-text">{currentCourse.title}</p>
            </div>
          </button>
          <div className="h-8 w-px bg-tactical-text/10" />
          <div className="hidden md:block">
            <p className="text-[10px] font-mono text-tactical-muted uppercase tracking-widest leading-none mb-1">Current Node / 現在地</p>
            <p className="text-xs font-display font-bold tracking-widest uppercase text-tactical-text/60">
              {currentChapter.title}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setState('intro')}
            className="p-3 hover:bg-tactical-text/5 rounded-xl transition-all border border-transparent hover:border-tactical-text/10 text-tactical-muted hover:text-tactical-cyan"
            title="Return to TOP"
          >
            <Home size={20} />
          </button>
          
          <button 
            onClick={cycleTheme}
            className="p-3 hover:bg-tactical-text/5 rounded-xl transition-all border border-transparent hover:border-tactical-text/10 text-tactical-muted hover:text-tactical-cyan flex items-center gap-2"
            title="Switch Theme"
          >
            <Palette size={20} />
            <span className="text-[10px] font-mono uppercase tracking-widest hidden lg:block">{theme}</span>
          </button>

          <div className="flex items-center gap-4 px-6 py-2 bg-tactical-text/5 rounded-2xl border border-tactical-text/10">
            <div className="text-right">
              <p className="text-[9px] font-mono text-tactical-muted uppercase tracking-widest leading-none mb-1">Sync Status / 同期状態</p>
              <p className="text-sm font-display font-bold text-tactical-cyan">LVL {level}</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-tactical-cyan/10 flex items-center justify-center border border-tactical-cyan/20">
              <Zap size={18} className="text-tactical-cyan" />
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-4">
            <div className="text-right">
              <p className="text-[9px] font-mono text-tactical-muted uppercase tracking-widest leading-none mb-1">Data Points</p>
              <p className="text-sm font-display font-bold text-tactical-purple">{xp} XP</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-tactical-purple/10 flex items-center justify-center border border-tactical-purple/20">
              <Brain size={18} className="text-tactical-purple" />
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-40 pb-32 px-8 max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {!showQuiz ? (
            <motion.div
              key={`content-${currentSub.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-16"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-2 py-0.5 bg-tactical-cyan/10 border border-tactical-cyan/20 rounded font-mono text-[10px] tracking-[0.2em] uppercase text-tactical-cyan"
                  >
                    NODE_{currentSub.id}
                  </motion.span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                <h2 className="text-large font-bold leading-[1.2] uppercase tracking-tight text-white">
                  {currentSub.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-6">
                  {/* Intro Text Panel */}
                  <motion.div 
                    whileHover={{ borderColor: 'rgba(0,242,255,0.3)' }}
                    className="p-6 glass-panel transition-all group relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-tactical-cyan/30 group-hover:bg-tactical-cyan transition-colors" />
                    <p className="text-content font-normal leading-[1.6] text-tactical-text">
                      {currentSub.introText}
                    </p>
                  </motion.div>

                  {/* Bullets Panel */}
                  <motion.div 
                    whileHover={{ borderColor: 'rgba(139,92,246,0.3)' }}
                    className="p-6 glass-panel transition-all"
                  >
                    <ul className="space-y-4">
                      {currentSub.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-4 text-content font-normal leading-[1.6] text-tactical-muted group/item">
                          <div className="mt-2 w-1.5 h-1.5 bg-tactical-purple/40 group-hover/item:bg-tactical-purple transition-colors shrink-0 rotate-45" />
                          <span className="group-hover/item:text-tactical-text transition-colors">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                <div className="lg:col-span-4 space-y-6">
                  <div className="p-6 glass-panel border-white/5 space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sentence font-normal text-tactical-muted uppercase tracking-widest">
                        <span>Analysis Progress</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          className="h-full bg-tactical-cyan"
                        />
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      {(currentSubIdx > 0 || currentChapterIdx > 0 || showQuiz) && (
                        <motion.button
                          whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleBack}
                          className="flex-1 py-4 border border-white/10 rounded-xl font-display font-bold uppercase tracking-[0.2em] text-[11px] transition-all flex items-center justify-center gap-2 text-tactical-muted"
                        >
                          <ChevronRight size={14} className="rotate-180" />
                          <span>Previous</span>
                        </motion.button>
                      )}
                      
                      <motion.button
                        whileHover={{ backgroundColor: 'var(--text-main)', color: 'var(--bg-color)' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleNext}
                        className="flex-[2] py-4 border border-white/20 rounded-xl font-display font-bold uppercase tracking-[0.2em] text-[11px] transition-all flex items-center justify-center gap-2"
                      >
                        <span>{currentSub.quiz ? "Initiate Validation" : "Next Protocol"}</span>
                        <ChevronRight size={14} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`quiz-${currentSub.id}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 glass-panel border-tactical-purple/30 rounded-full">
                  <Terminal size={14} className="text-tactical-purple" />
                  <span className="text-sentence font-mono text-tactical-purple uppercase tracking-[0.2em]">Validation Protocol</span>
                </div>
                <h3 className="text-large font-bold leading-[1.2] uppercase tracking-tight text-tactical-text mx-auto">
                  {currentSub.quiz?.question}
                </h3>
              </div>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBack}
                  className="flex-1 py-4 border border-white/10 rounded-xl font-display font-bold uppercase tracking-[0.2em] text-[11px] transition-all flex items-center justify-center gap-2 text-tactical-muted"
                >
                  <ChevronRight size={14} className="rotate-180" />
                  <span>Back</span>
                </motion.button>
              </div>

              <div className="grid gap-3">
                {currentSub.quiz?.options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleQuizAnswer(idx)}
                    disabled={answeredCorrectly !== null}
                    className={cn(
                      "w-full text-left p-5 glass-panel transition-all flex items-center justify-between group relative overflow-hidden",
                      answeredCorrectly === null && "hover:border-tactical-cyan/50 hover:bg-white/5",
                      answeredCorrectly === true && idx === currentSub.quiz?.correctIndex && "border-tactical-emerald bg-tactical-emerald/10 text-tactical-emerald",
                      answeredCorrectly === false && idx === currentSub.quiz?.correctIndex && "border-tactical-emerald/50 text-tactical-emerald",
                      answeredCorrectly === false && idx === selectedOption && "border-red-500 bg-red-500/10 text-red-400"
                    )}
                  >
                    <div className="flex items-center gap-6 relative z-10">
                      <span className="font-mono text-xs opacity-30 group-hover:opacity-100 transition-opacity">0{idx + 1}</span>
                      <span className="text-content font-medium tracking-tight text-tactical-text">{option}</span>
                    </div>
                    {answeredCorrectly === true && idx === currentSub.quiz?.correctIndex && <CheckCircle2 className="text-tactical-emerald" size={20} />}
                    {answeredCorrectly === false && idx === selectedOption && <AlertTriangle className="text-red-500" size={20} />}
                    
                    {answeredCorrectly === null && (
                      <div className="absolute top-0 left-0 w-1 h-full bg-tactical-cyan opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </motion.button>
                ))}
              </div>

              {answeredCorrectly !== null && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div className={cn(
                    "p-6 glass-panel border-l-4",
                    answeredCorrectly ? "border-l-tactical-emerald bg-tactical-emerald/5" : "border-l-red-500 bg-red-500/5"
                  )}>
                    <div className="flex items-center gap-2 mb-2">
                      <Cpu size={14} className="opacity-40" />
                      <p className="font-mono font-bold uppercase tracking-[0.2em] text-sentence opacity-40">
                        {answeredCorrectly ? "Access Granted" : "Validation Failed"}
                      </p>
                    </div>
                    <p className="text-content font-normal leading-[1.6] text-tactical-text">
                      {currentSub.quiz?.explanation}
                    </p>
                  </div>

                  {answeredCorrectly === true && currentSub.topic && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-8 glass-panel border-tactical-cyan/20 bg-tactical-cyan/5 relative overflow-hidden group"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Brain size={48} className="text-tactical-cyan" />
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <Zap size={14} className="text-tactical-cyan" />
                        <span className="text-sentence font-mono font-bold uppercase tracking-[0.3em] text-tactical-cyan">Core Insight Unlocked</span>
                      </div>
                      <p className="text-small font-bold leading-[1.3] text-tactical-text italic tracking-tight">
                        "{currentSub.topic}"
                      </p>
                    </motion.div>
                  )}

                  {answeredCorrectly === true && (
                    <div className="flex justify-center">
                      <motion.button
                        whileHover={{ backgroundColor: 'var(--text-main)', color: 'var(--bg-color)' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleNext}
                        className="px-12 py-4 border border-white/20 rounded-xl font-display font-bold uppercase tracking-[0.3em] text-xs transition-all flex items-center gap-3 text-tactical-text"
                      >
                        <span>Next Protocol</span>
                        <ChevronRight size={18} />
                      </motion.button>
                    </div>
                  )}

                  {answeredCorrectly === false && (
                    <div className="flex justify-center">
                      <motion.button
                        whileHover={{ backgroundColor: '#ef4444', color: '#fff' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setShowQuiz(false);
                          setAnsweredCorrectly(null);
                          setSelectedOption(null);
                        }}
                        className="px-12 py-4 border border-red-500 rounded-xl font-display font-bold uppercase tracking-[0.3em] text-xs transition-all flex items-center gap-3 text-red-500"
                      >
                        <Wind size={18} className="rotate-180" />
                        <span>Retry Protocol</span>
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-0 left-0 w-full h-12 glass-panel border-t border-white/5 z-30 flex items-center justify-between px-8 text-[9px] font-mono text-zinc-500 uppercase tracking-[0.3em]">
        <div className="flex gap-8">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-tactical-emerald animate-pulse" />
            <span>System Online</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-tactical-cyan" />
            <span>Encryption: AES-256</span>
          </div>
        </div>
        <div className="flex gap-8">
          <span>Node {currentChapterIdx + 1}.{currentSubIdx + 1}</span>
          <span className="text-tactical-cyan/40">© 2026 TACTICAL_AWAKENING_OS</span>
        </div>
      </footer>

      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-50 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tactical/1920/1080?blur=10')] bg-cover mix-blend-overlay" />
      </div>
      {renderCharacter()}
    </div>
  );
}
