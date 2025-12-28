
import React, { useState, useEffect } from 'react';
import { RESOURCES } from '../constants';
import { ContentType } from '../types';
import { Play, Headphones, Zap, Lock, PenTool, Unlock, ArrowLeft, Save, FolderOpen, RotateCcw, Pause, CheckCircle2, MapPin } from 'lucide-react';

const GrowthEquationItem = ({ equation, result }: { equation: string, result: string }) => (
    <div className="py-6 border-b border-slate-100 last:border-0 group hover:bg-slate-50 transition-colors px-4">
        <div className="flex items-center gap-4 mb-2">
            <div className="w-6 h-6 bg-[#eb5e28] rounded flex items-center justify-center flex-shrink-0 shadow-sm">
                <MapPin size={14} className="text-white fill-white" />
            </div>
            <h4 className="text-xl md:text-2xl font-black text-[#403d39] tracking-tight">{equation}</h4>
        </div>
        <div className="flex justify-end pr-4">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">= {result}</p>
        </div>
    </div>
);

// Loader component defined before usage to avoid hoisting issues
const Loader2 = ({ size, className }: { size: number, className: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
);

export const Techniques: React.FC = () => {
  const [activeToolId, setActiveToolId] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [breathPhase, setBreathPhase] = useState<'READY' | 'INHALE' | 'HOLD' | 'EXHALE'>('READY');
  const [timeLeft, setTimeLeft] = useState(300);
  const [isActive, setIsActive] = useState(false);
  const [cycleCount, setCycleCount] = useState(0);

  const techniques = RESOURCES.filter(r => r.type === ContentType.TECHNIQUE);
  const activeTool = RESOURCES.find(r => r.id === activeToolId);

  useEffect(() => {
    const saved = localStorage.getItem('day1_coaching_data');
    if (saved) {
      try {
        setAnswers(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    }
  }, []);

  useEffect(() => {
    if (activeToolId === 't1') {
        setBreathPhase('READY');
        setTimeLeft(300);
        setIsActive(false);
        setCycleCount(0);
    }
    setSaveStatus('idle');
  }, [activeToolId]);

  useEffect(() => {
    let interval: any;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setBreathPhase('READY');
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  useEffect(() => {
    let breathInterval: any;
    const runCycle = () => {
        setBreathPhase('INHALE');
        setTimeout(() => {
            if (!isActive) return;
            setBreathPhase('HOLD');
            setTimeout(() => {
                if (!isActive) return;
                setBreathPhase('EXHALE');
                setTimeout(() => {
                    if (!isActive) return;
                    setBreathPhase('HOLD');
                    setCycleCount(c => c + 1);
                }, 4000);
            }, 4000);
        }, 4000);
    };
    if (isActive) {
        if (breathPhase === 'READY') runCycle();
        breathInterval = setInterval(runCycle, 16000);
    }
    return () => clearInterval(breathInterval);
  }, [isActive]);

  const handleInputChange = (key: string, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const saveMission = () => {
    setSaveStatus('saving');
    setTimeout(() => {
        localStorage.setItem('day1_coaching_data', JSON.stringify(answers));
        setSaveStatus('saved');
        setTimeout(() => {
            if (activeToolId === 't3') {
                handleInputChange('t3_content', '');
            }
            setActiveToolId(null);
        }, 1500);
    }, 800);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (activeTool) {
    return (
        <div className="animate-fade-in pb-20">
            <button 
                onClick={() => setActiveToolId(null)}
                className="flex items-center text-slate-500 hover:text-orange-600 font-bold mb-6 transition-colors group"
            >
                <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Tools
            </button>

            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
                {activeTool.id !== 't_growth_equations' && (
                  <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                      <div className="relative z-10">
                           <div className="flex items-center gap-2 mb-2">
                               <span className="bg-orange-600 text-white text-[10px] font-black px-2 py-1 rounded-sm uppercase tracking-widest">
                                   Active Protocol
                               </span>
                               {activeTool.tags.map(tag => (
                                   <span key={tag} className="text-slate-400 text-[10px] font-bold uppercase tracking-widest border border-slate-700 px-2 py-1 rounded-sm">
                                       {tag}
                                   </span>
                               ))}
                           </div>
                          <h2 className="text-3xl font-black tracking-tight">{activeTool.title}</h2>
                          <p className="text-slate-400 mt-2 max-w-2xl">{activeTool.description}</p>
                      </div>
                  </div>
                )}

                <div className={`${activeTool.id === 't_growth_equations' ? 'p-0' : 'p-6 md:p-10 bg-slate-50'}`}>
                    {activeTool.id === 't_growth_equations' && (
                        <div className="bg-[#e9ecef] min-h-[800px] flex flex-col items-center py-12 px-4 relative overflow-hidden">
                            {/* Orange Badge Header */}
                            <div className="bg-[#eb5e28] px-8 py-2 rounded-full mb-6 shadow-xl">
                                <span className="text-white font-black uppercase tracking-widest text-sm">DAY1 MINDSET</span>
                            </div>
                            
                            {/* Title */}
                            <h2 className="text-6xl font-black text-[#403d39] mb-12 text-center leading-tight">
                                7 Growth<br/>Equations
                            </h2>

                            {/* The Main Card Container */}
                            <div className="bg-white rounded-[40px] w-full max-w-2xl shadow-2xl p-4 md:p-12 mb-20 relative z-10 overflow-hidden border border-slate-200">
                                <GrowthEquationItem equation="Thoughts + Words + Actions" result="Alignment" />
                                <GrowthEquationItem equation="Hardship + Forgiveness" result="Wisdom" />
                                <GrowthEquationItem equation="Idea + Emotion + Time" result="Belief" />
                                <GrowthEquationItem equation="Expression + Expansion" result="Fulfillment" />
                                <GrowthEquationItem equation="Peace + Power" result="Poise" />
                                <GrowthEquationItem equation="Belief x Behavior" result="Progress" />
                                <GrowthEquationItem equation="Prayer + Expectancy x Praise" result="Miracle" />
                            </div>

                            {/* Mountain Illustration Footer */}
                            <div className="absolute bottom-0 left-0 w-full pointer-events-none">
                                <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto opacity-80">
                                    <path fill="#ced4da" fillOpacity="1" d="M0,288L48,272C96,256,192,224,288,197.3C384,171,480,149,576,165.3C672,181,768,235,864,229.3C960,224,1056,160,1152,144C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                                    <path fill="#6c757d" fillOpacity="1" d="M0,160L60,170.7C120,181,240,203,360,181.3C480,160,600,96,720,85.3C840,75,960,117,1080,144C1200,171,1320,181,1380,186.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
                                    <path fill="#212529" fillOpacity="1" d="M0,224L60,202.7C120,181,240,139,360,138.7C480,139,600,181,720,208C840,235,960,245,1080,224C1200,203,1320,149,1380,122.7L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
                                </svg>
                            </div>
                        </div>
                    )}

                    {activeTool.id === 't_origin' && (
                        <div className="max-w-3xl mx-auto space-y-8">
                            <div className="bg-white p-6 rounded-xl border-l-4 border-orange-500 shadow-sm">
                                <p className="text-lg text-slate-700 font-medium italic">
                                    "Every superhero has a moment where they decide to leave the ordinary world behind. This is your moment. Be honest. Be bold."
                                </p>
                            </div>
                            
                            <div className="space-y-3">
                                <label className="block text-lg font-black text-slate-900 uppercase tracking-wide">
                                    1. Why do you want to become a superhero?
                                </label>
                                <p className="text-sm text-slate-500">What pain, desire, or revelation is driving this transformation?</p>
                                <textarea 
                                    value={answers.t_origin_why || ''}
                                    onChange={(e) => handleInputChange('t_origin_why', e.target.value)}
                                    className="w-full p-5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all h-40 font-medium text-slate-800 placeholder-slate-300 resize-none shadow-sm"
                                    placeholder="I refuse to accept average because..."
                                ></textarea>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-lg font-black text-slate-900 uppercase tracking-wide">
                                    2. What do you hope to achieve?
                                </label>
                                <p className="text-sm text-slate-500">Define the impact you will have on your world.</p>
                                <textarea 
                                    value={answers.t_origin_achieve || ''}
                                    onChange={(e) => handleInputChange('t_origin_achieve', e.target.value)}
                                    className="w-full p-5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all h-40 font-medium text-slate-800 placeholder-slate-300 resize-none shadow-sm"
                                    placeholder="I will create..."
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTool.id === 't_ideal_world' && (
                        <div className="max-w-3xl mx-auto space-y-8">
                             <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-xl mb-8 shadow-sm flex items-start gap-4">
                                <div className="p-2 bg-indigo-100 rounded-full text-indigo-600 flex-shrink-0">
                                    <Zap size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-indigo-900 text-lg mb-1">Identity is Key</h4>
                                    <p className="text-indigo-800 text-base leading-relaxed">
                                        Remember: <strong className="font-black">Identity is key to attracting your goals.</strong> You don't attract what you want; you attract who you are. Design the world that the superhero version of you inhabits.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="block text-lg font-black text-slate-900 uppercase tracking-wide">
                                    Describe your Ideal World
                                </label>
                                <p className="text-sm text-slate-500 mb-2">
                                    What does it look like? How does it feel? Who are the people around you? Be specific.
                                </p>
                                <textarea 
                                    value={answers.t_ideal_description || ''}
                                    onChange={(e) => handleInputChange('t_ideal_description', e.target.value)}
                                    className="w-full p-5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all h-64 font-medium text-slate-800 placeholder-slate-300 resize-none shadow-sm"
                                    placeholder="In my ideal world, I wake up to..."
                                ></textarea>
                            </div>
                            
                            <div className="space-y-3">
                                <label className="block text-lg font-black text-slate-900 uppercase tracking-wide">
                                    Who are you in this world?
                                </label>
                                <textarea 
                                    value={answers.t_ideal_identity || ''}
                                    onChange={(e) => handleInputChange('t_ideal_identity', e.target.value)}
                                    className="w-full p-5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all h-32 font-medium text-slate-800 placeholder-slate-300 resize-none shadow-sm"
                                    placeholder="I am confident, disciplined, and..."
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTool.id === 't3' && (
                        <div className="max-w-3xl mx-auto space-y-6">
                             <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-xl mb-6 shadow-sm">
                                <div className="flex gap-4">
                                    <div className="p-2 bg-yellow-100 rounded-full text-yellow-700 flex-shrink-0">
                                        <FolderOpen size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-yellow-900 text-lg mb-1">Offload Protocol</h4>
                                        <p className="text-yellow-800 font-medium italic">
                                            "Not all good ideas are for right now. This is a place to save them and release them from our mind."
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-3">
                                <label className="block text-lg font-black text-slate-900 uppercase tracking-wide">
                                    What's the idea?
                                </label>
                                <p className="text-sm text-slate-500">Capture it now. Execute it later. Keep your RAM clear for today's mission.</p>
                                <textarea 
                                    value={answers.t3_content || ''}
                                    onChange={(e) => handleInputChange('t3_content', e.target.value)}
                                    className="w-full p-5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all h-64 font-medium text-slate-800 placeholder-slate-300 resize-none shadow-sm"
                                    placeholder="Describe the concept, project, or future goal..."
                                ></textarea>
                            </div>
                        </div>
                    )}

                    {activeTool.id === 't1' && (
                        <div className="max-w-2xl mx-auto text-center">
                            <div className="bg-slate-900 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden border border-slate-700">
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 pointer-events-none"></div>
                                <div className="relative z-10 flex flex-col items-center justify-center h-[400px]">
                                    <div className="relative flex items-center justify-center">
                                        <div className="absolute w-64 h-64 rounded-full border-2 border-slate-700"></div>
                                        <div 
                                            className={`w-64 h-64 rounded-full bg-orange-500/20 backdrop-blur-sm border-4 border-orange-500 flex items-center justify-center transition-all duration-[4000ms] ease-in-out ${
                                                breathPhase === 'INHALE' ? 'scale-100 bg-orange-500/30' : 
                                                breathPhase === 'EXHALE' ? 'scale-50 bg-orange-500/10' :
                                                isActive ? 'scale-100' : 'scale-75'
                                            }`}
                                        >
                                            <div className="text-center">
                                                <p className="text-white text-2xl font-black tracking-widest uppercase animate-pulse">
                                                    {isActive ? breathPhase : 'READY'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-12 font-mono text-4xl font-bold text-slate-400">
                                        {formatTime(timeLeft)}
                                    </div>
                                    <div className="mt-8 flex gap-4">
                                        <button 
                                            onClick={() => setIsActive(!isActive)}
                                            className={`px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg flex items-center ${
                                                isActive 
                                                ? 'bg-slate-800 text-white hover:bg-slate-700' 
                                                : 'bg-orange-600 text-white hover:bg-orange-500 shadow-orange-500/30'
                                            }`}
                                        >
                                            {isActive ? <Pause size={20} className="mr-2"/> : <Play size={20} className="mr-2" />}
                                            {isActive ? 'PAUSE' : 'START DRILL'}
                                        </button>
                                        <button 
                                            onClick={() => { setIsActive(false); setTimeLeft(300); setBreathPhase('READY'); }}
                                            className="p-3 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                                        >
                                            <RotateCcw size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTool.id === 'p1' && (
                        <div className="max-w-4xl mx-auto">
                            <div className="bg-slate-900 rounded-t-xl p-6 flex items-center justify-center border-b-4 border-orange-500">
                                <div className="flex items-center gap-3">
                                     <Zap className="text-orange-500 fill-orange-500" size={32} />
                                     <h2 className="text-2xl font-black text-white tracking-widest uppercase">Superhero Training Self-Audit</h2>
                                </div>
                            </div>
                            
                            <div className="bg-white border border-slate-200 p-8 space-y-10 rounded-b-xl shadow-sm">
                                <div className="space-y-4">
                                    <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-r-lg inline-block mb-2">
                                        <p className="font-serif italic text-yellow-800 font-bold">"Reasons before Results." - Jim Rohn</p>
                                    </div>
                                    <label className="block text-lg font-black text-slate-900 uppercase">My Reason to Complete This Audit:</label>
                                    <textarea 
                                        value={answers.p1_reason || ''}
                                        onChange={(e) => handleInputChange('p1_reason', e.target.value)}
                                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-900 h-32 font-medium" 
                                        placeholder="I am doing this because..."
                                    ></textarea>
                                </div>

                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="p-2 bg-slate-900 rounded-full text-white"><Zap size={16} /></div>
                                            <h3 className="font-black text-slate-900 uppercase text-lg">Health</h3>
                                        </div>
                                        <label className="text-xs font-bold text-slate-500 uppercase">Currently</label>
                                        <textarea value={answers.p1_health_current || ''} onChange={(e) => handleInputChange('p1_health_current', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg h-24 text-sm" placeholder="Current status..."></textarea>
                                        <label className="text-xs font-bold text-slate-500 uppercase">My Ideal</label>
                                        <textarea value={answers.p1_health_ideal || ''} onChange={(e) => handleInputChange('p1_health_ideal', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg h-24 text-sm" placeholder="Ideal state..."></textarea>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="p-2 bg-slate-900 rounded-full text-white"><Lock size={16} /></div>
                                            <h3 className="font-black text-slate-900 uppercase text-lg">Wealth</h3>
                                        </div>
                                        <label className="text-xs font-bold text-slate-500 uppercase">Currently</label>
                                        <textarea value={answers.p1_wealth_current || ''} onChange={(e) => handleInputChange('p1_wealth_current', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg h-24 text-sm" placeholder="Current status..."></textarea>
                                        <label className="text-xs font-bold text-slate-500 uppercase">My Ideal</label>
                                        <textarea value={answers.p1_wealth_ideal || ''} onChange={(e) => handleInputChange('p1_wealth_ideal', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg h-24 text-sm" placeholder="Ideal state..."></textarea>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="p-2 bg-slate-900 rounded-full text-white"><Unlock size={16} /></div>
                                            <h3 className="font-black text-slate-900 uppercase text-lg">Relationships</h3>
                                        </div>
                                        <label className="text-xs font-bold text-slate-500 uppercase">Currently</label>
                                        <textarea value={answers.p1_rel_current || ''} onChange={(e) => handleInputChange('p1_rel_current', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg h-24 text-sm" placeholder="Family, Self, Business, God..."></textarea>
                                        <label className="text-xs font-bold text-slate-500 uppercase">My Ideal</label>
                                        <textarea value={answers.p1_rel_ideal || ''} onChange={(e) => handleInputChange('p1_rel_ideal', e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg h-24 text-sm" placeholder="Ideal state..."></textarea>
                                    </div>
                                </div>

                                <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                                    <h3 className="font-black text-slate-900 uppercase mb-4 text-center">I am Releasing and Letting Go Of...</h3>
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-xs font-bold text-orange-800 uppercase mb-2">People</label>
                                            <textarea value={answers.p1_release_people || ''} onChange={(e) => handleInputChange('p1_release_people', e.target.value)} className="w-full p-3 bg-white border border-orange-200 rounded-lg h-32 text-sm" placeholder="Names..."></textarea>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-orange-800 uppercase mb-2">Habits & Ideas</label>
                                            <textarea value={answers.p1_release_habits || ''} onChange={(e) => handleInputChange('p1_release_habits', e.target.value)} className="w-full p-3 bg-white border border-orange-200 rounded-lg h-32 text-sm" placeholder="Habits to burn..."></textarea>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTool.id !== 't_origin' && activeTool.id !== 't_ideal_world' && activeTool.id !== 't3' && activeTool.id !== 't1' && activeTool.id !== 'p1' && activeTool.id !== 't_growth_equations' && (
                         <div className="text-center py-12 max-w-2xl mx-auto">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-200 text-slate-400 rounded-full mb-4">
                                <PenTool size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Journaling Mode Active</h3>
                            <p className="text-slate-500 italic mb-6">Record your thoughts and reflections for this protocol.</p>
                            <textarea 
                                value={answers[activeTool.id] || ''}
                                onChange={(e) => handleInputChange(activeTool.id, e.target.value)}
                                className="w-full p-5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent h-64 resize-none shadow-sm"
                                placeholder="Begin writing here..."
                            ></textarea>
                         </div>
                    )}

                    {activeTool.id !== 't1' && activeTool.id !== 't_growth_equations' && (
                        <div className="mt-8 pt-8 border-t border-slate-200 flex justify-end max-w-3xl mx-auto">
                            <button 
                                onClick={saveMission}
                                disabled={saveStatus !== 'idle'}
                                className={`min-w-[200px] px-8 py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center ${
                                    saveStatus === 'saved' 
                                    ? 'bg-green-600 text-white shadow-green-500/30' 
                                    : 'bg-orange-600 text-white hover:bg-orange-500 shadow-orange-500/30 hover:shadow-xl hover:-translate-y-0.5'
                                }`}
                            >
                                {saveStatus === 'idle' && <><Save size={20} className="mr-2" /> {activeTool.id === 't3' ? 'Archive Idea' : 'Save & Complete Mission'}</>}
                                {saveStatus === 'saving' && <Loader2 size={20} className="animate-spin mr-2" />}
                                {saveStatus === 'saved' && <><CheckCircle2 size={20} className="mr-2" /> Mission Accomplished</>}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Training Tools</h2>
        <p className="text-slate-500 font-medium">Interactive exercises to upgrade your operating system.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techniques.map((tech) => (
          <div key={tech.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center hover:shadow-md transition-shadow group">
             <div className="relative w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-slate-900">
                <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden">
                     {tech.id === 't_growth_equations' ? (
                       <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 p-2 text-center group-hover:scale-110 transition-transform">
                          <span className="text-[8px] font-black text-slate-400 uppercase mb-1">Equation</span>
                          <span className="text-lg font-black text-slate-800 leading-none">A + B = C</span>
                       </div>
                     ) : (
                       <>
                        {tech.tags.includes('Audio') && <Headphones className="text-orange-500 opacity-80" size={32} />}
                        {tech.tags.includes('Ideas') && <FolderOpen className="text-orange-500 opacity-80" size={32} />}
                        {tech.tags.includes('Writing') && !tech.tags.includes('Ideas') && <PenTool className="text-orange-500 opacity-80" size={32} />}
                        {!tech.tags.includes('Audio') && !tech.tags.includes('Ideas') && !tech.tags.includes('Writing') && <Zap className="text-orange-500 opacity-80" size={32} />}
                       </>
                     )}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                    {(tech.tags.includes('Writing') || tech.tags.includes('Ideas')) ? <PenTool className="text-white drop-shadow-md" size={32} /> : <Play className="text-white drop-shadow-md" size={32} />}
                </div>
             </div>
             
             <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900">{tech.title}</h3>
                <div className="flex items-center text-xs font-bold text-slate-400 mt-2 mb-3 space-x-3 uppercase tracking-wider">
                   <span>{tech.duration}</span>
                   <span>•</span>
                   <span>{tech.tags.join(', ')}</span>
                </div>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-2">{tech.description}</p>
                <button 
                    onClick={() => setActiveToolId(tech.id)}
                    className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-orange-600 transition-colors inline-flex items-center shadow-sm"
                >
                  {(tech.tags.includes('Writing') || tech.tags.includes('Ideas')) ? <PenTool size={16} className="mr-2" /> : <Play size={16} className="mr-2" />} 
                  {tech.tags.includes('Ideas') ? 'Open Folder' : (tech.id === 't_growth_equations' ? 'View Intel' : (tech.id === 't1' ? 'Initialize Drill' : (tech.tags.includes('Writing') ? 'Start Writing' : 'Begin')))}
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
