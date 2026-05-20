import React, { useState, useEffect } from 'react';
import { UNITS, DBMS_QUESTIONS } from './data/dbmsQuestions';
import { generateStandaloneHtml } from './utils/exportHtml';
import QuestionCard from './components/QuestionCard';
import FlashcardViewer from './components/FlashcardViewer';
import ExamSimulator from './components/ExamSimulator';
import StudyProgress from './components/StudyProgress';
import { 
  Database, 
  Search, 
  BookOpen, 
  HelpCircle, 
  ClipboardList, 
  Download, 
  Bookmark, 
  Check, 
  RefreshCw,
  Award,
  ListFilter,
  FileCheck
} from 'lucide-react';

export default function App() {
  // Navigation Tabs state
  const [activeTab, setActiveTab] = useState<'study' | 'flashcards' | 'exam' | 'export'>('study');
  
  // Filtering states
  const [activeUnitId, setActiveUnitId] = useState<number | null>(null);
  const [activeType, setActiveType] = useState<'all' | '2marks' | '13marks' | '15marks'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  // Persistent user state
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [customNotes, setCustomNotes] = useState<Record<string, string>>({});

  // Hydrate persistence stats from localStorage on mount
  useEffect(() => {
    try {
      const storedCompleted = localStorage.getItem('cs3492_completed_ids');
      const storedBookmarked = localStorage.getItem('cs3492_bookmarked_ids');
      const storedNotes = localStorage.getItem('cs3492_notes');      if (storedCompleted) setCompletedIds(JSON.parse(storedCompleted));
      if (storedBookmarked) setBookmarkedIds(JSON.parse(storedBookmarked));
      if (storedNotes) setCustomNotes(JSON.parse(storedNotes));
    } catch (e) {
      console.error('Failed to parse localStorage values:', e);
    }
  }, []);

  // Update persistent collections onChange
  const saveCompleted = (ids: string[]) => {
    setCompletedIds(ids);
    localStorage.setItem('cs3492_completed_ids', JSON.stringify(ids));
  };

  const saveBookmarked = (ids: string[]) => {
    setBookmarkedIds(ids);
    localStorage.setItem('cs3492_bookmarked_ids', JSON.stringify(ids));
  };

  const handleToggleCompleted = (id: string) => {
    const nextCompleted = completedIds.includes(id)
      ? completedIds.filter(item => item !== id)
      : [...completedIds, id];
    saveCompleted(nextCompleted);
  };

  const handleToggleBookmark = (id: string) => {
    const nextBookmarked = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter(item => item !== id)
      : [...bookmarkedIds, id];
    saveBookmarked(nextBookmarked);
  };

  const handleSaveNote = (id: string, text: string) => {
    const nextNotes = { ...customNotes, [id]: text };
    setCustomNotes(nextNotes);
    localStorage.setItem('cs3492_notes', JSON.stringify(nextNotes));
  };

  // Build the trigger to download the standalone compiled HTML guide
  const handleDownloadStandaloneHtml = () => {
    const compiledHtml = generateStandaloneHtml(UNITS, DBMS_QUESTIONS);
    const blob = new Blob([compiledHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CS3492_DBMS_Important_Questions_Study_Guide.html';
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to clear your studied milestones, notes, and handbook bookmarks?')) {
      saveCompleted([]);
      saveBookmarked([]);
      setCustomNotes({});
      localStorage.removeItem('cs3492_notes');
    }
  };

  // Filter computation pipelines
  const filteredQuestions = DBMS_QUESTIONS.filter(q => {
    // 1. Unit filter
    if (activeUnitId !== null && q.unitId !== activeUnitId) return false;
    
    // 2. Question type filter (Marks filter)
    if (activeType !== 'all' && q.type !== activeType) return false;

    // 3. Bookmark only constraint
    if (showBookmarksOnly && !bookmarkedIds.includes(q.id)) return false;

    // 4. Search text matches queries
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchQuestion = q.question.toLowerCase().includes(query);
      const matchKeywords = q.keywords.some(kw => kw.toLowerCase().includes(query));
      const matchAnswer = q.answer.toLowerCase().includes(query);
      if (!matchQuestion && !matchKeywords && !matchAnswer) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500/30 selection:text-blue-200 relative overflow-x-hidden">
      
      {/* Decorative background blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-[45%] right-[20%] w-[400px] h-[400px] bg-purple-600/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Upper Navigation bar & Brand Header */}
      <nav className="bg-slate-950/40 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-2 md:py-0 min-h-[4rem] gap-2">
            
            {/* College Logo Title */}
            <div className="flex items-center space-x-3 py-2 sm:py-0">
              <div className="p-2 sm:p-2.5 bg-gradient-to-br from-blue-550 to-indigo-550 text-white rounded-xl shadow-md shadow-blue-500/20 shrink-0">
                <Database className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-blue-105" />
              </div>
              <div className="min-w-0">
                <span className="text-[9px] font-bold text-blue-400 block tracking-widest leading-none font-mono uppercase">Anna University</span>
                <h1 className="text-xs sm:text-sm font-extrabold bg-gradient-to-br from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-tight leading-normal truncate">CS3492 — DBMS Exam Companion</h1>
              </div>
            </div>

            {/* Menu Tabs Navigation */}
            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-2 sm:py-0">
              <button
                type="button"
                id="tab_study"
                onClick={() => setActiveTab('study')}
                className={`flex items-center space-x-1.5 sm:space-x-2 text-xs font-semibold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border transition-all shrink-0 ${
                  activeTab === 'study'
                    ? 'bg-blue-500/15 border-blue-400/30 text-blue-200 shadow-md shadow-blue-500/5'
                    : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" />
                <span className="hidden sm:inline">Unit Navigator</span>
              </button>

              <button
                type="button"
                id="tab_flashcards"
                onClick={() => setActiveTab('flashcards')}
                className={`flex items-center space-x-1.5 sm:space-x-2 text-xs font-semibold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border transition-all shrink-0 ${
                  activeTab === 'flashcards'
                    ? 'bg-teal-500/15 border-teal-400/30 text-teal-200 shadow-md shadow-teal-500/5'
                    : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-400" />
                <span className="hidden sm:inline">Active Recall</span>
              </button>

              <button
                type="button"
                id="tab_exam"
                onClick={() => setActiveTab('exam')}
                className={`flex items-center space-x-1.5 sm:space-x-2 text-xs font-semibold px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border transition-all shrink-0 ${
                  activeTab === 'exam'
                    ? 'bg-purple-500/15 border-purple-400/30 text-purple-200 shadow-md shadow-purple-500/5'
                    : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                <ClipboardList className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
                <span className="hidden sm:inline">Model Exams</span>
              </button>

              <button
                type="button"
                id="tab_export"
                onClick={() => setActiveTab('export')}
                className={`flex items-center space-x-1.5 sm:space-x-2 text-xs font-semibold px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl transition-all shadow-lg shadow-emerald-500/20 border border-emerald-400/40 shrink-0`}
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Export HTML</span>
                <span className="sm:hidden">Export</span>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Main Content Layout container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
        
        {/* TAB 1: Study Center */}
        {activeTab === 'study' && (
          <div className="space-y-6">
            
            {/* Interactive Progress Tracking board */}
            <StudyProgress 
              units={UNITS} 
              questions={DBMS_QUESTIONS} 
              completedIds={completedIds} 
              bookmarkedIds={bookmarkedIds}
              activeUnitId={activeUnitId}
              onSelectUnit={setActiveUnitId}
            />

            {/* Filter and Search console block */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6 shadow-xl space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                
                {/* Search query tracker */}
                <div className="relative flex-1 w-full lg:max-w-md">
                  <Search className="absolute left-3.5 top-[14px] h-4.5 w-4.5 text-slate-450" />
                  <input
                    type="text"
                    id="search_questions"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search keywords (e.g. normalization, lock, RAID, BCNF)..."
                    className="w-full text-xs pl-10 pr-10 py-3.5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-white/5 text-slate-200 placeholder-slate-400 transition-all"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-3.5 text-xs text-slate-400 hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Score filtering buttons */}
                <div className="flex items-center gap-2 flex-wrap text-xs font-semibold">
                  <span className="text-slate-400 hidden sm:inline mr-1 text-[11px] uppercase tracking-wider font-mono">Exam Type:</span>
                  {(['all', '2marks', '13marks', '15marks'] as const).map((typeVal) => (
                    <button
                      key={typeVal}
                      type="button"
                      id={`btn_filter_type_${typeVal}`}
                      onClick={() => setActiveType(typeVal)}
                      className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border text-xs font-semibold transition-all capitalize ${
                        activeType === typeVal
                          ? 'bg-blue-500 border-blue-400 text-white shadow-lg shadow-blue-500/20'
                          : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {typeVal === 'all' ? 'All Questions' : typeVal === '2marks' ? 'Part A (2M)' : typeVal === '13marks' ? 'Part B (13M)' : 'Part C (15M)'}
                    </button>
                  ))}
                </div>

                {/* Bookmarks toggle selector */}
                <button
                  type="button"
                  id="btn_filter_bookmarks"
                  onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
                  className={`flex items-center justify-center space-x-2 text-xs font-bold px-4 py-2 rounded-xl border transition-all w-full lg:w-auto ${
                    showBookmarksOnly
                      ? 'bg-amber-500/25 border-amber-400/40 text-amber-200 shadow-md shadow-amber-500/10'
                      : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${showBookmarksOnly ? 'fill-current text-amber-400' : ''}`} />
                  <span>Starred Only ({bookmarkedIds.length})</span>
                </button>
              </div>

              {/* Filtering labels state summary */}
              {(activeUnitId !== null || activeType !== 'all' || showBookmarksOnly || searchQuery !== '') && (
                <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] text-slate-400 font-medium">
                  <div>
                    Matching indices: <span className="font-mono font-bold text-blue-400">{filteredQuestions.length}</span> out of {DBMS_QUESTIONS.length} syllabus questions.
                    {activeUnitId !== null && ` | Filtered by ${UNITS.find(u => u.id === activeUnitId)?.code}`}
                    {activeType !== 'all' && ` | Marks: ${activeType}`}
                  </div>
                  <button
                    onClick={() => {
                      setActiveUnitId(null);
                      setActiveType('all');
                      setSearchQuery('');
                      setShowBookmarksOnly(false);
                    }}
                    className="text-blue-400 hover:text-blue-300 font-semibold hover:underline"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Questions lists layout */}
            {filteredQuestions.length > 0 ? (
              <div className="space-y-4">
                {filteredQuestions.map((question) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    isBookmarked={bookmarkedIds.includes(question.id)}
                    isCompleted={completedIds.includes(question.id)}
                    customNote={customNotes[question.id] || ''}
                    searchFilter={searchQuery}
                    onToggleBookmark={handleToggleBookmark}
                    onToggleCompleted={handleToggleCompleted}
                    onSaveNote={handleSaveNote}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center max-w-md mx-auto space-y-4 shadow-xl">
                <div className="w-12 h-12 rounded-full bg-white/5 text-slate-400 flex items-center justify-center mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-semibold text-white">No matching questions found</h4>
                <p className="text-xs text-slate-400">Try adjusting your query descriptors, expanding your criteria limits, or clearing other filter tags.</p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Active Recall Flashcards */}
        {activeTab === 'flashcards' && (
          <FlashcardViewer 
            questions={DBMS_QUESTIONS} 
            completedIds={completedIds} 
            onToggleCompleted={handleToggleCompleted} 
          />
        )}

        {/* TAB 3: Model Exams practice */}
        {activeTab === 'exam' && (
          <ExamSimulator 
            questions={DBMS_QUESTIONS} 
            completedIds={completedIds} 
            onToggleCompleted={handleToggleCompleted} 
          />
        )}

        {/* TAB 4: Export study hub */}
        {activeTab === 'export' && (
          <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-xl space-y-6 text-center">
            <div className="w-16 h-16 bg-emerald-500/15 text-emerald-450 border border-emerald-500/25 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/5">
              <Download className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">Export Standalone Offline HTML Compendiums</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                Download a fully responsive, beautiful, single-file HTML document containing all 2-mark, 13-mark, and 15-mark questions with answers. You can open it locally on your phone or laptop offline, or print to a PDF.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 max-w-sm mx-auto space-y-4">
              <button
                type="button"
                id="btn_download_html_manual"
                onClick={handleDownloadStandaloneHtml}
                className="w-full font-bold px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl shadow-lg shadow-emerald-500/20 transition-colors flex items-center justify-center space-x-2 border border-emerald-400/40 cursor-pointer"
              >
                <Download className="w-4.5 h-4.5" />
                <span>Download Study Companion HTML</span>
              </button>

              <p className="text-[10px] text-slate-500">
                Guaranteed high-contrast typography, interactive self-tests (expandable answer toggles), and paper schema definitions included.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={handleResetProgress}
                className="text-[10px] font-bold text-slate-500 hover:text-red-400 transition-colors"
              >
                Clear Studied Milestones & Notes History
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Persistent platform footer */}
      <footer className="bg-slate-950/40 backdrop-blur-xl border-t border-white/10 text-center py-6 text-xs text-slate-500 mt-auto font-mono">
        <p>© {new Date().getFullYear()} CS3492 Data Base Management Systems • Anna University R2021 Syllabus Study Guide</p>
      </footer>

    </div>
  );
}
