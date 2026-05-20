import React, { useState } from 'react';
import { Question } from '../types';
import { Check, HelpCircle, RefreshCw, ChevronLeft, ChevronRight, Shuffle, AlertCircle } from 'lucide-react';

interface FlashcardViewerProps {
  questions: Question[];
  completedIds: string[];
  onToggleCompleted: (id: string) => void;
}

export default function FlashcardViewer({
  questions,
  completedIds,
  onToggleCompleted
}: FlashcardViewerProps) {
  const flashcards = questions.filter(q => q.type === '2marks');
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'unlearned' | 'mastered'>('all');

  // Filter flashcards based on user selection
  const filteredCards = flashcards.filter(card => {
    const isMastered = completedIds.includes(card.id);
    if (filterMode === 'unlearned') return !isMastered;
    if (filterMode === 'mastered') return isMastered;
    return true;
  });

  const activeCard = filteredCards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 150);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * filteredCards.length);
      setCurrentIndex(randomIndex);
    }, 150);
  };

  const handleToggleMastery = () => {
    if (activeCard) {
      onToggleCompleted(activeCard.id);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Intro and Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/5 backdrop-blur-xl p-5 border border-white/10 rounded-2xl shadow-xl">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <HelpCircle className="w-4.5 h-4.5 text-teal-400" />
            <span>Active Recall Flashcards (2-Marks)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">Test yourself on essential short definitions. Flips to reveal matching schemes.</p>
        </div>
        <div className="flex space-x-1.5 self-start">
          {(['all', 'unlearned', 'mastered'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              id={`btn_flashcard_filter_${mode}`}
              onClick={() => {
                setCurrentIndex(0);
                setIsFlipped(false);
                setFilterMode(mode);
              }}
              className={`text-[10px] sm:text-xs px-3 py-1.5 rounded-xl border font-bold capitalize transition-all whitespace-nowrap ${
                filterMode === mode
                  ? 'bg-teal-500/20 border-teal-400/40 text-teal-200'
                  : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {mode} ({mode === 'all' ? flashcards.length : mode === 'unlearned' ? flashcards.filter(c => !completedIds.includes(c.id)).length : flashcards.filter(c => completedIds.includes(c.id)).length})
            </button>
          ))}
        </div>
      </div>

      {filteredCards.length > 0 && activeCard ? (
        <div className="space-y-6 animate-fadeIn">
          {/* Main Flashcard Flip block container */}
          <div 
            className="perspective-1000 w-full min-h-[300px] cursor-pointer group"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div 
              className={`relative w-full h-full min-h-[300px] transition-transform duration-500 transform-style-3d border rounded-3xl shadow-xl ${
                isFlipped ? 'rotate-y-180 bg-slate-900/90 border-teal-500/15' : 'bg-slate-900/80 backdrop-blur-xl border-white/10 text-white'
              }`}
            >
              {/* FRONT SIDE */}
              <div className={`absolute inset-0 w-full h-full p-5 sm:p-8 flex flex-col justify-between backface-invisible ${isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-teal-400 font-bold">
                  <span>CS3492 EXAM PILOT PREP</span>
                  <span>{activeCard.unitName}</span>
                </div>
                
                <div className="my-auto text-center space-y-4">
                  <span className="text-[10px] font-mono uppercase bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full font-extrabold border border-teal-500/25">
                    Question {currentIndex + 1} of {filteredCards.length}
                  </span>
                  <blockquote className="text-sm sm:text-base md:text-lg font-bold leading-relaxed tracking-normal font-sans text-white px-2">
                    "{activeCard.question}"
                  </blockquote>
                </div>

                <div className="text-center text-[10px] text-teal-300/60 flex items-center justify-center space-x-1.5 font-mono uppercase tracking-wider">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>Click card to reveal evaluation sheet</span>
                </div>
              </div>

              {/* BACK SIDE */}
              <div className={`absolute inset-0 w-full h-full p-5 sm:p-8 flex flex-col justify-between bg-slate-900/95 backdrop-blur-xl rounded-3xl border border-white/10 overflow-y-auto backface-invisible rotate-y-180 transition-opacity duration-300 ${isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-white/10 pb-2.5">
                  <span className="font-extrabold text-teal-400 uppercase tracking-wider">Evaluation Sheet Key</span>
                  <span>Question {currentIndex + 1} of {filteredCards.length}</span>
                </div>

                <div className="my-auto py-3 text-slate-200 text-sm leading-relaxed overflow-y-auto overflow-x-auto max-h-[180px] w-full" onClick={(e) => e.stopPropagation()}>
                  <div dangerouslySetInnerHTML={{ __html: activeCard.answer }} />
                </div>

                <div className="text-center text-[10px] text-slate-500 border-t border-white/10 pt-2.5 flex items-center justify-center space-x-1.5 font-mono uppercase tracking-wider">
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Click card to repeat active testing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Flashcard toolbar console */}
          <div className="flex items-center justify-between max-w-sm mx-auto">
            <button
              type="button"
              onClick={handlePrev}
              className="p-3 bg-white/5 border border-white/10 text-slate-300 rounded-xl hover:bg-white/10 hover:text-white transition-all shadow-md"
              title="Previous card"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              id="btn_flashcard_toggle_mastery"
              onClick={handleToggleMastery}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl text-xs font-bold border transition-all ${
                completedIds.includes(activeCard.id)
                  ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-250 shadow-md shadow-emerald-500/10'
                  : 'bg-white/5 border-white/10 text-slate-350 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Check className="w-4 h-4 text-emerald-400" />
              <span>{completedIds.includes(activeCard.id) ? 'Mastered!' : 'Mark Mastered'}</span>
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="p-3 bg-white/5 border border-white/10 text-slate-300 rounded-xl hover:bg-white/10 hover:text-white transition-all shadow-md"
              title="Shuffle cards"
            >
              <Shuffle className="w-4.5 h-4.5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="p-3 bg-white/5 border border-white/10 text-slate-300 rounded-xl hover:bg-white/10 hover:text-white transition-all shadow-md"
              title="Next card"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-8 text-center space-y-4 shadow-xl">
          <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
          <h4 className="text-sm font-semibold text-amber-204">No Flashcards Match Filters</h4>
          <p className="text-xs text-amber-300 max-w-sm mx-auto leading-relaxed">
            Change filter mode above (e.g. show 'All') or mark some definitions as studied to populate this section.
          </p>
        </div>
      )}
    </div>
  );
}
