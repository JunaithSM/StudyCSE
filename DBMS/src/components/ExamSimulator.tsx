import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { FileText, AlertCircle, Play, Pause, RotateCw, Lightbulb, ChevronRight, Eye, CheckCircle } from 'lucide-react';

interface ExamSimulatorProps {
  questions: Question[];
  onToggleCompleted: (id: string) => void;
  completedIds: string[];
}

interface GeneratedPaper {
  id: string;
  partA: Question[];
  partB: Question[];
  partC: Question;
}

export default function ExamSimulator({
  questions,
  onToggleCompleted,
  completedIds
}: ExamSimulatorProps) {
  const [paper, setPaper] = useState<GeneratedPaper | null>(null);
  const [timeLeft, setTimeLeft] = useState(10800); // 3 Hours in seconds
  const [timerRunning, setTimerRunning] = useState(false);
  const [revealAnswerId, setRevealAnswerId] = useState<Record<string, boolean>>({});

  // Core generator algorithm pulling correct questions per category
  const generateMockPaper = () => {
    // Part A: 10 questions (Exactly 2 from each of 5 units, worth 2 marks)
    const partAQuestions: Question[] = [];
    // Part B: 5 questions (Exactly 1 from each of 5 units, worth 13 marks)
    const partBQuestions: Question[] = [];
    
    for (let u = 1; u <= 5; u++) {
      const unitQ2m = questions.filter(q => q.unitId === u && q.type === '2marks');
      const unitQ13m = questions.filter(q => q.unitId === u && q.type === '13marks');
      
      // Shuffle and pick 2 for Part A
      const shuffled2m = [...unitQ2m].sort(() => 0.5 - Math.random());
      partAQuestions.push(...shuffled2m.slice(0, 2));

      // Shuffle and pick 1 for Part B
      const shuffled13m = [...unitQ13m].sort(() => 0.5 - Math.random());
      if (shuffled13m[0]) partBQuestions.push(shuffled13m[0]);
    }

    // Part C: 1 question (15-marker, pulled from Unit II, III, IV or V)
    const partCSelection = questions.filter(q => q.type === '15marks');
    const randomPartC = partCSelection[Math.floor(Math.random() * partCSelection.length)];

    setPaper({
      id: Math.random().toString(36).substr(2, 9),
      partA: partAQuestions,
      partB: partBQuestions,
      partC: randomPartC
    });

    setTimeLeft(10800); // Reset countdown timer
    setTimerRunning(false);
    setRevealAnswerId({});
  };

  // Run initial generator once loaded
  useEffect(() => {
    if (questions.length > 0 && !paper) {
      generateMockPaper();
    }
  }, [questions]);

  // Handle countdown interval hook
  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const toggleRevealAnswer = (id: string) => {
    setRevealAnswerId(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Simulation control dashboard */}
      <div className="bg-white/5 backdrop-blur-xl text-white rounded-2xl p-6 shadow-xl flex flex-col md:flex-row justify-between items-center gap-4 border border-white/10">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2.5 font-mono">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse inline-block" />
            <span>EXAMINATION PRACTICE PORTAL</span>
          </h3>
          <p className="text-xs text-slate-400">Regulation 2021 model exam engine compiling random balanced indices.</p>
        </div>

        <div className="flex items-center space-x-4 bg-slate-900/50 p-3 rounded-xl border border-white/5">
          <div className="text-right">
            <span className="text-[9px] text-slate-500 block font-mono font-bold uppercase tracking-widest">TIMER STATE</span>
            <span className="text-md font-mono font-bold tracking-widest text-sky-450">{formatTime(timeLeft)}</span>
          </div>
          <div className="flex space-x-1 border-l border-white/10 pl-3">
            <button
              onClick={() => setTimerRunning(!timerRunning)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                timerRunning ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
              }`}
              title={timerRunning ? 'Pause timer' : 'Start countdown'}
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setTimeLeft(10800)}
              className="p-2 bg-white/5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              title="Reset countdown"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button
          onClick={generateMockPaper}
          className="text-xs font-bold px-4.5 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center space-x-2 border border-blue-400/40 cursor-pointer"
        >
          <RotateCw className="w-4 h-4" />
          <span>Assemble New Paper</span>
        </button>
      </div>

      {paper ? (
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-4 sm:p-8 max-w-4xl mx-auto space-y-8 relative overflow-hidden font-sans">
          
          {/* Watermark/Layout elements to look like a university question sheet */}
          <div className="border-4 border-double border-white/10 p-4 sm:p-6 text-center space-y-1 relative bg-white/2 rounded-xl">
            <div className="sm:absolute right-4 top-4 relative mb-4 sm:mb-0 inline-block text-[10px] font-mono border border-white/10 bg-white/5 px-2.5 py-0.5 rounded text-slate-350 font-bold mx-auto">
              REG. NO.: [ 2026_AU_DBMS ]
            </div>
            
            <h4 className="text-xs font-semibold text-slate-400 font-mono tracking-widest uppercase mb-1">Anna University, Chennai</h4>
            <h5 className="text-[11px] font-bold text-slate-300 uppercase tracking-wide">B.E. / B.Tech. Degree Semester Examinations</h5>
            <div className="h-0.5 w-1/4 bg-white/20 mx-auto my-2" />
            <h2 className="text-xs sm:text-sm font-extrabold text-white tracking-wide font-mono uppercase pb-1 leading-normal">CS3492 — DATABASE MANAGEMENT SYSTEMS</h2>
            <p className="text-[11px] font-medium text-slate-405 font-serif italic">Regulation 2021 — Under Graduate Curriculum Program</p>
            <div className="flex justify-between items-center text-[10px] font-mono font-semibold text-slate-400 pt-3.5 max-w-sm mx-auto">
              <span>Time: 3.00 Hours</span>
              <span>Max Marks: 100</span>
            </div>
          </div>

          {/* PART A segment */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/15 pb-1.5 gap-1.5">
              <h3 className="font-mono font-bold text-xs text-blue-300 tracking-wider">PART A — (10 × 2 = 20 Marks)</h3>
              <span className="text-[10px] font-semibold text-slate-400">Short Answers: All Questions Compulsory</span>
            </div>

            <ol className="divide-y divide-white/5">
              {paper.partA.map((q, idx) => (
                <li key={q.id} className="py-4 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <p className="text-sm font-semibold text-white">
                      <span className="font-mono text-slate-400 mr-2">Q{idx + 1}.</span>
                      {q.question}
                    </p>
                    <span className="text-xs font-mono font-bold text-slate-400 shrink-0">(2)</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleRevealAnswer(q.id)}
                      className="text-[10px] font-bold px-2.5 py-1 px-3 py-1.5 text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 rounded-md transition-colors flex items-center space-x-1 border border-blue-500/15 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{revealAnswerId[q.id] ? 'Hide Solution' : 'Check Answer'}</span>
                    </button>
                    <button
                      onClick={() => onToggleCompleted(q.id)}
                      className={`text-[10px] font-semibold px-3 py-1.5 border rounded-md transition-all cursor-pointer ${
                        completedIds.includes(q.id)
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200 shadow-md shadow-emerald-500/10'
                          : 'bg-white/5 border-white/10 text-slate-350 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                      {completedIds.includes(q.id) ? 'Reviewed!' : 'Mark Studied'}
                    </button>
                  </div>

                  {revealAnswerId[q.id] && (
                    <div className="bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-white/5 text-slate-205 text-xs leading-relaxed max-w-3xl font-sans overflow-x-auto">
                      <div dangerouslySetInnerHTML={{ __html: q.answer }} />
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* PART B segment */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/15 pb-1.5 gap-1.5">
              <h3 className="font-mono font-bold text-xs text-indigo-300 tracking-wider">PART B — (5 × 13 = 65 Marks)</h3>
              <span className="text-[10px] font-semibold text-slate-400">Essay Answers: One Question per Unit</span>
            </div>

            <ol className="divide-y divide-white/5">
              {paper.partB.map((q, idx) => (
                <li key={q.id} className="py-5 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div className="text-sm font-semibold text-white">
                      <span className="font-mono text-slate-400 mr-2">Q{idx + 11}.</span>
                      {q.question}
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-400 shrink-0">(13)</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleRevealAnswer(q.id)}
                      className="text-[10px] font-bold px-3 py-1.5 text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 rounded-md transition-colors flex items-center space-x-1 border border-blue-500/15 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{revealAnswerId[q.id] ? 'Hide Solution' : 'Check Answer'}</span>
                    </button>
                    <button
                      onClick={() => onToggleCompleted(q.id)}
                      className={`text-[10px] font-semibold px-3 py-1.5 border rounded-md transition-all cursor-pointer ${
                        completedIds.includes(q.id)
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200 shadow-md shadow-emerald-500/10'
                          : 'bg-white/5 border-white/10 text-slate-350 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                      {completedIds.includes(q.id) ? 'Reviewed!' : 'Mark Studied'}
                    </button>
                  </div>

                  {revealAnswerId[q.id] && (
                    <div className="bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-white/5 text-slate-205 text-xs leading-relaxed space-y-4 max-w-3xl font-sans overflow-x-auto">
                      <div dangerouslySetInnerHTML={{ __html: q.answer }} />
                      {q.markingScheme && (
                        <div className="bg-amber-500/10 border border-amber-500/25 p-4 rounded-xl text-[11px] text-amber-250 font-sans shadow-inner">
                          <strong>Part B Rubrics:</strong>
                          <ul className="list-disc pl-5 mt-1 text-amber-200/80 font-sans leading-relaxed">
                            {q.markingScheme.map((item, idx) => <li key={idx}>{item}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* PART C segment */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-white/15 pb-1.5 gap-1.5">
              <h3 className="font-mono font-bold text-xs text-purple-300 tracking-wider">PART C — (1 × 15 = 15 Marks)</h3>
              <span className="text-[10px] font-semibold text-slate-400">Comprehensive Case / Design Query</span>
            </div>

            <div className="py-5 space-y-3">
              <div className="flex justify-between items-start gap-4">
                <div className="text-sm font-semibold text-white">
                  <span className="font-mono text-slate-400 mr-2">Q16.</span>
                  {paper.partC.question}
                </div>
                <span className="text-xs font-mono font-bold text-slate-400 shrink-0">(15)</span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleRevealAnswer(paper.partC.id)}
                  className="text-[10px] font-bold px-3 py-1.5 text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 rounded-md transition-colors flex items-center space-x-1 border border-blue-500/15 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{revealAnswerId[paper.partC.id] ? 'Hide Solution' : 'Check Answer'}</span>
                </button>
                <button
                  onClick={() => onToggleCompleted(paper.partC.id)}
                  className={`text-[10px] font-semibold px-3 py-1.5 border rounded-md transition-all cursor-pointer ${
                    completedIds.includes(paper.partC.id)
                      ? 'bg-emerald-500/20 border-emerald-450/40 text-emerald-200 shadow-md shadow-emerald-500/10'
                      : 'bg-white/5 border-white/10 text-slate-350 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                  {completedIds.includes(paper.partC.id) ? 'Reviewed!' : 'Mark Studied'}
                </button>
              </div>

              {revealAnswerId[paper.partC.id] && (
                <div className="bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-white/5 text-slate-205 text-xs leading-relaxed space-y-4 max-w-3xl font-sans overflow-x-auto">
                  <div dangerouslySetInnerHTML={{ __html: paper.partC.answer }} />
                  {paper.partC.markingScheme && (
                    <div className="bg-purple-500/10 border border-purple-500/25 p-4 rounded-xl text-[11px] text-purple-250 font-sans shadow-inner">
                      <strong>Design Rubrics (Part C):</strong>
                      <ul className="list-disc pl-5 mt-1 text-purple-200/80 font-sans leading-relaxed">
                        {paper.partC.markingScheme.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center p-12 text-slate-500">Assembling evaluation criteria... Please wait.</div>
      )}
    </div>
  );
}
