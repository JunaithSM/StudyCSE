import React from 'react';
import { Unit, Question } from '../types';
import { CheckCircle2, Bookmark, Award, BookOpen } from 'lucide-react';

interface StudyProgressProps {
  units: Unit[];
  questions: Question[];
  completedIds: string[];
  bookmarkedIds: string[];
  activeUnitId: number | null;
  onSelectUnit: (unitId: number | null) => void;
}

export default function StudyProgress({
  units,
  questions,
  completedIds,
  bookmarkedIds,
  activeUnitId,
  onSelectUnit
}: StudyProgressProps) {
  const totalQuestions = questions.length;
  const totalCompleted = completedIds.filter(id => questions.some(q => q.id === id)).length;
  const totalBookmarked = bookmarkedIds.filter(id => questions.some(q => q.id === id)).length;
  
  const overallCompletedPercentage = totalQuestions > 0 
    ? Math.round((totalCompleted / totalQuestions) * 100) 
    : 0;

  return (
    <div className="space-y-6">
      {/* Overall Stats summary header box */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-xl flex items-center space-x-4">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/10">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-white leading-tight">{totalQuestions}</div>
            <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Total Questions</div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-xl flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/10">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-emerald-400 leading-tight">
              {totalCompleted} <span className="text-xs text-slate-400">({overallCompletedPercentage}%)</span>
            </div>
            <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Completed Answers</div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-xl flex items-center space-x-4">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/10">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold font-mono text-amber-550 leading-tight">{totalBookmarked}</div>
            <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Revision Anchors</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600/20 to-indigo-600/30 backdrop-blur-xl border border-blue-500/20 text-white p-5 rounded-2xl shadow-xl flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-blue-300 uppercase tracking-widest">Syllabus Mastery</div>
            <div className="text-sm font-extrabold mt-1 text-sky-400 leading-tight">
              {overallCompletedPercentage === 100 ? 'Course Mastered!' : 'Exam Preparedness'}
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="w-14 h-14" viewBox="0 0 36 36">
              <path
                className="text-white/10"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-sky-400"
                strokeWidth="3.5"
                strokeDasharray={`${overallCompletedPercentage}, 100`}
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <text x="18" y="21.5" className="fill-current text-white font-mono font-bold text-[9px]" textAnchor="middle">
                {overallCompletedPercentage}%
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Unit Filter Navigation Rows */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-[10px] font-bold text-slate-450 uppercase tracking-widest">Syllabus Breakdown (R2021 Regulation)</h3>
          <button 
            type="button"
            id="btn_clear_unit_filter"
            onClick={() => onSelectUnit(null)}
            className={`text-xs px-3.5 py-1.5 rounded-xl border transition-all ${
              activeUnitId === null 
                ? 'bg-blue-500/20 border-blue-400/30 text-blue-200 font-bold' 
                : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            Show All Units
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {units.map(unit => {
            const unitQuestions = questions.filter(q => q.unitId === unit.id);
            const unitTotal = unitQuestions.length;
            const unitCompleted = unitQuestions.filter(q => completedIds.includes(q.id)).length;
            const percentage = unitTotal > 0 ? Math.round((unitCompleted / unitTotal) * 100) : 0;
            const isActive = activeUnitId === unit.id;

            return (
              <button
                key={unit.id}
                id={`btn_unit_progress_${unit.id}`}
                onClick={() => onSelectUnit(unit.id)}
                className={`text-left p-3.5 sm:p-5 rounded-2xl border transition-all relative overflow-hidden group ${
                  isActive 
                    ? 'bg-blue-500/15 border-blue-500/40 ring-2 ring-blue-500/10 shadow-lg shadow-blue-500/5' 
                    : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:border-white/15'
                }`}
              >
                <div className="flex justify-between items-start mb-2.5">
                  <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                    isActive ? 'bg-blue-550/20 text-blue-300 border-blue-500/30' : 'bg-white/5 text-slate-400 border-white/5'
                  }`}>
                    {unit.code}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-slate-205 transition-colors">
                    {unitCompleted}/{unitTotal}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white leading-tight mb-2.5 truncate group-hover:text-blue-300 transition-colors">
                  {unit.title}
                </h4>
                
                {/* Horizontal progress indicators */}
                <div className="w-full bg-slate-905 bg-slate-900/60 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-350 ${
                      percentage === 100 ? 'bg-emerald-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[10px] text-slate-500">Mastery</span>
                  <span className="text-[10px] font-mono font-bold text-slate-300">{percentage}%</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
