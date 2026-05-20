import React, { useState } from 'react';
import { Question } from '../types';
import { Bookmark, CheckCircle2, ChevronDown, ChevronUp, FileText, Sparkles, MessageSquare } from 'lucide-react';

interface QuestionCardProps {
  key?: string;
  question: Question;
  isBookmarked: boolean;
  isCompleted: boolean;
  customNote: string;
  searchFilter: string;
  onToggleBookmark: (id: string) => void;
  onToggleCompleted: (id: string) => void;
  onSaveNote: (id: string, noteText: string) => void;
}

export default function QuestionCard({
  question,
  isBookmarked,
  isCompleted,
  customNote,
  searchFilter,
  onToggleBookmark,
  onToggleCompleted,
  onSaveNote
}: QuestionCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [noteText, setNoteText] = useState(customNote);
  const [isEditingNote, setIsEditingNote] = useState(false);

  // Helper to highlight matching text for search terms
  const highlightText = (text: string, search: string) => {
    if (!search.trim()) return <span>{text}</span>;
    const parts = text.split(new RegExp(`(${search.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === search.toLowerCase() ? (
            <mark key={i} className="bg-yellow-100 text-yellow-900 font-semibold px-0.5 rounded">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  const handleNoteSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveNote(question.id, noteText);
    setIsEditingNote(false);
  };

  const marksLabel = question.type === '2marks' ? '2 Marks' : question.type === '13marks' ? '13 Marks' : '15 Marks';
  
  const getBadgeColors = (type: string) => {
    switch(type) {
      case '2marks':
        return 'bg-teal-500/10 text-teal-300 border-teal-500/20';
      case '13marks':
        return 'bg-blue-500/10 text-blue-300 border-blue-500/20';
      default:
        return 'bg-purple-500/10 text-purple-300 border-purple-500/20';
    }
  };

  return (
    <div 
      className={`border backdrop-blur-xl rounded-2xl shadow-lg transition-all duration-250 ${
        isCompleted ? 'border-emerald-500/30 bg-emerald-500/5 shadow-emerald-500/5' : 'border-white/10 bg-white/5 hover:border-white/20'
      }`}
    >
      {/* Question Header Card */}
      <div 
        className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between cursor-pointer select-none gap-3"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2.5 mb-2 flex-wrap gap-y-1">
            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${getBadgeColors(question.type)}`}>
              {marksLabel}
            </span>
            <span className="text-[10px] font-mono font-medium text-slate-400">
              {question.unitName}
            </span>
          </div>
          
          <h3 className="text-sm font-semibold text-slate-100 leading-snug">
            {highlightText(question.question, searchFilter)}
          </h3>
          
          {/* Concept tags row */}
          <div className="flex items-center space-x-2 mt-2.5 flex-wrap gap-y-1 text-[10px] text-slate-400">
            <span className="font-medium text-slate-500 font-mono">Core:</span>
            {question.keywords.map((kw, i) => (
              <span key={i} className="bg-white/5 border border-white/5 rounded px-1.5 py-0.5 text-slate-300 font-mono">
                {highlightText(kw, searchFilter)}
              </span>
            ))}
          </div>
        </div>

        {/* Action button panel */}
        <div className="flex items-center space-x-2 self-start mt-1 sm:mt-0 pt-1 sm:pt-0" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            id={`btn_toggle_bookmark_${question.id}`}
            onClick={() => onToggleBookmark(question.id)}
            className={`p-2 rounded-xl border transition-all ${
              isBookmarked 
                ? 'bg-amber-500/20 border-amber-400/40 text-amber-300 shadow-md shadow-amber-500/10' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-205'
            }`}
            title="Add to Revision Bookmark"
          >
            <Bookmark className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current" />
          </button>
          
          <button
            type="button"
            id={`btn_toggle_complete_${question.id}`}
            onClick={() => onToggleCompleted(question.id)}
            className={`p-2 rounded-xl border transition-all ${
              isCompleted 
                ? 'bg-emerald-500/20 border-emerald-450/40 text-emerald-300 shadow-md shadow-emerald-500/10' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-slate-205'
            }`}
            title="Mark as Studied"
          >
            <CheckCircle2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-205 transition-all"
          >
            {isOpen ? <ChevronUp className="w-4 h-4 sm:w-4.5 sm:h-4.5" /> : <ChevronDown className="w-4 h-4 sm:w-4.5 sm:h-4.5" />}
          </button>
        </div>
      </div>

      {/* Accordion Expandable Detailed Answer Content */}
      {isOpen && (
        <div className="border-t border-white/10 p-4 sm:p-6 bg-slate-900/10 space-y-4">
          <div className="prose prose-sm max-w-none text-slate-350">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 font-mono">Exemplary Answer Mapping</h4>
            <div 
              className="bg-slate-900/60 p-4 sm:p-5 rounded-xl border border-white/5 font-sans leading-relaxed text-sm shadow-2xs text-slate-200 overflow-x-auto block w-full no-scrollbar"
              dangerouslySetInnerHTML={{ __html: question.answer }}
            />
          </div>

          {/* Anna University Evaluation Scheme Info box */}
          {question.markingScheme && (
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3.5 sm:p-4 text-xs">
              <div className="flex items-center space-x-2 text-amber-300 font-semibold mb-1.5 font-mono">
                <FileText className="w-4 h-4 text-amber-400" />
                <span>Anna University Evaluation Key</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-amber-200/85 font-medium font-sans">
                {question.markingScheme.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Memo Tip Note section */}
          <div className="border-t border-white/10 pt-4">
            {isEditingNote ? (
              <form onSubmit={handleNoteSaveSubmit} className="space-y-2">
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">My Study Notes (Persistent)</label>
                <textarea
                  id={`note_textarea_${question.id}`}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  className="w-full text-xs p-3 border border-white/10 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500 bg-slate-950/40 text-slate-205"
                  rows={2}
                  placeholder="Record summary concepts, exam formulas, or acronym mappings to study offline..."
                />
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      setNoteText(customNote);
                      setIsEditingNote(false);
                    }}
                    className="text-xs px-3 py-1 border rounded-md text-slate-400 hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    id={`btn_save_note_${question.id}`}
                    className="text-xs px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium"
                  >
                    Save Note
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-start justify-between bg-slate-900/40 rounded-lg p-3 border border-white/5">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-[10px] font-semibold text-slate-400 uppercase mb-1 font-mono">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>My Revision Memory Tips</span>
                  </div>
                  {customNote ? (
                    <p className="text-xs text-slate-200 italic px-1 font-sans">{customNote}</p>
                  ) : (
                    <p className="text-xs text-slate-500 italic px-1">No custom memory tips logged for this question yet.</p>
                  )}
                </div>
                <button
                  type="button"
                  id={`btn_edit_note_${question.id}`}
                  onClick={() => setIsEditingNote(true)}
                  className="text-[10px] font-semibold text-blue-400 hover:text-blue-300 hover:underline shrink-0"
                >
                  {customNote ? 'Edit Tip' : 'Add Tip'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
