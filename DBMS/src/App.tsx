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
  FileCheck,
  ArrowUp
} from 'lucide-react';

export default function App() {
  // Navigation Tabs state
  const [activeTab, setActiveTab] = useState<'study' | 'flashcards' | 'exam' | 'export'>('study');
  
  // Filtering states
  const [activeUnitId, setActiveUnitId] = useState<number | null>(null);
  const [activeType, setActiveType] = useState<'all' | '2marks' | '13marks' | '15marks'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  // Floating header show/hide state for immersive mobile reading (minimizes scrolling fatigue)
  const [showHeader, setShowHeader] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timeoutId: NodeJS.Timeout | null = null;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Near top of screen, keep header open
      if (currentScrollY < 60) {
        setShowHeader(true);
        setShowScrollTop(false);
        if (timeoutId) clearTimeout(timeoutId);
        return;
      }

      // Show back to top button if scrolled down past 300px
      setShowScrollTop(currentScrollY > 300);

      // Scrolling down -> hide, scrolling up -> reveal
      if (currentScrollY > lastScrollY + 8) {
        setShowHeader(false);
      } else if (currentScrollY < lastScrollY - 8) {
        setShowHeader(true);
      }

      lastScrollY = currentScrollY;

      // Handle stagnation: auto-hide navbar after 3 seconds of in-place reading
      if (timeoutId) clearTimeout(timeoutId);
      if (currentScrollY > 150) {
        timeoutId = setTimeout(() => {
          setShowHeader(false);
        }, 3000);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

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
      <nav className={`bg-slate-950/45 backdrop-blur-2xl border-b border-white/10 fixed top-0 left-0 right-0 z-45 transition-transform duration-300 ease-in-out shadow-lg shadow-black/40 ${
        showHeader ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-2 md:py-0 min-h-[4rem] gap-2">
            
            {/* College Logo Title */}
            <div className="flex items-center space-x-3 py-1.5 md:py-0">
              <div className="p-2 sm:p-2.5 bg-gradient-to-br from-blue-550 to-indigo-555 text-white rounded-xl shadow-md shadow-blue-500/20 shrink-0">
                <Database className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-white" />
              </div>
              <div className="min-w-0">
                <span className="text-[9px] font-bold text-blue-400 block tracking-widest leading-none font-mono uppercase">Anna University</span>
                <h1 className="text-xs sm:text-sm font-extrabold bg-gradient-to-br from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-tight leading-normal truncate">CS3492 — DBMS Exam Companion</h1>
              </div>
            </div>

            {/* Menu Tabs Navigation */}
            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar py-1.5 md:py-0">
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
                className={`flex items-center space-x-1.5 sm:space-x-2 text-xs font-semibold px-2.5 sm:px-3.5 py-1.5 sm:py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl transition-all shadow-lg shadow-emerald-500/20 border border-emerald-400/40 shrink-0`}
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Export HTML</span>
                <span className="sm:hidden">Export</span>
              </button>
            </div>

          </div>
        </div>

        {/* Dynamic Secondary Action Toolbar (Fully handles filtering and search at the header level) */}
        {activeTab === 'study' && (
          <div className="border-t border-white/5 bg-slate-950/75 backdrop-blur-3xl px-4 sm:px-6 lg:px-8 py-2 md:py-2.5 shadow-md">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
              
              {/* Left group: Unit Filter Dropdown & Search query input bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 md:max-w-3xl">
                
                {/* Unit Select drop-control */}
                <div className="flex items-center space-x-2 shrink-0">
                  <span className="text-slate-400 font-bold whitespace-nowrap uppercase text-[10px] tracking-wider font-mono">Unit:</span>
                  <select
                    id="header_unit_select"
                    value={activeUnitId === null ? 'all' : activeUnitId}
                    onChange={(e) => setActiveUnitId(e.target.value === 'all' ? null : Number(e.target.value))}
                    className="bg-slate-900 border border-white/10 text-slate-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/50 hover:bg-slate-800 transition-all font-bold cursor-pointer w-full sm:w-[190px]"
                  >
                    <option value="all">📁 All Exam Units (I - V)</option>
                    {UNITS.map(u => (
                      <option key={u.id} value={u.id}>
                        {u.code}: {u.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Search query input */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-450" />
                  <input
                    type="text"
                    id="header_search_input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search keywords, normalizations, isolation, RAID..."
                    className="w-full text-xs pl-8 pr-12 py-2 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-slate-900 text-slate-200 placeholder-slate-450 transition-all font-medium"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-2 text-[10px] text-slate-450 hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>

              </div>

              {/* Right group: Part A/B/C Level segments & Bookmark filters */}
              <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                
                {/* Score sections filter buttons */}
                <div className="flex items-center space-x-1.5 bg-slate-900 p-1 rounded-xl border border-white/5">
                  {(['all', '2marks', '13marks', '15marks'] as const).map((typeVal) => (
                    <button
                      key={typeVal}
                      type="button"
                      id={`header_filter_type_${typeVal}`}
                      onClick={() => setActiveType(typeVal)}
                      className={`px-2 md:px-2.5 py-1 rounded-lg text-[10px] md:text-[11px] font-bold transition-all capitalize whitespace-nowrap ${
                        activeType === typeVal
                          ? 'bg-blue-500 text-white shadow-sm'
                          : 'text-slate-450 hover:text-slate-200'
                      }`}
                    >
                      {typeVal === 'all' ? 'All' : typeVal === '2marks' ? 'Part A (2M)' : typeVal === '13marks' ? 'Part B (13M)' : 'Part C (15M)'}
                    </button>
                  ))}
                </div>

                {/* Bookmark Toggle */}
                <button
                  type="button"
                  id="header_filter_bookmarks"
                  onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
                  className={`flex items-center justify-center space-x-1 px-3 py-1.5 rounded-xl border transition-all text-[11px] font-bold ${
                    showBookmarksOnly
                      ? 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                      : 'bg-white/5 border-white/5 text-slate-350 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${showBookmarksOnly ? 'fill-current text-amber-400' : ''}`} />
                  <span>Starred ({bookmarkedIds.length})</span>
                </button>

              </div>

            </div>
          </div>
        )}
      </nav>

      {/* Main Content Layout container with responsive top padding to match dual-deck header height */}
      <main className={`max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-8 flex-1 w-full space-y-4 sm:space-y-6 transition-all duration-350 ${
        activeTab === 'study'
          ? 'pt-44 sm:pt-40 md:pt-36'
          : 'pt-28 md:pt-24'
      }`}>
        
        {/* TAB 1: Study Center */}
        {activeTab === 'study' && (
          <div className="space-y-4 sm:space-y-6">
            
            {/* Interactive Progress Tracking board */}
            <StudyProgress 
              units={UNITS} 
              questions={DBMS_QUESTIONS} 
              completedIds={completedIds} 
              bookmarkedIds={bookmarkedIds}
              activeUnitId={activeUnitId}
              onSelectUnit={setActiveUnitId}
            />

            {/* Quick Filter Status Strip alert */}
            {(activeUnitId !== null || activeType !== 'all' || showBookmarksOnly || searchQuery !== '') && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-400 shadow-md">
                <div className="flex items-center gap-2 flex-wrap">
                  Matching indices: <span className="font-mono font-bold text-blue-400">{filteredQuestions.length}</span> out of {DBMS_QUESTIONS.length} syllabus items.
                  {activeUnitId !== null && (
                    <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 text-[10px] font-mono">
                      {UNITS.find(u => u.id === activeUnitId)?.code}
                    </span>
                  )}
                  {activeType !== 'all' && (
                    <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[10px] font-mono">
                      {activeType === '2marks' ? '2M' : activeType === '13marks' ? '13M' : '15M'}
                    </span>
                  )}
                  {showBookmarksOnly && (
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-mono">
                      Starred
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    setActiveUnitId(null);
                    setActiveType('all');
                    setSearchQuery('');
                    setShowBookmarksOnly(false);
                  }}
                  className="text-blue-400 hover:text-blue-300 font-semibold hover:underline cursor-pointer transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}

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

      {/* Floating back to top button to make scrolling less fatigue */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 p-3 sm:p-3.5 bg-gradient-to-br from-blue-500 to-indigo-550 text-white rounded-xl shadow-xl shadow-blue-550/30 hover:scale-105 active:scale-95 transition-all border border-blue-400/40 cursor-pointer flex items-center justify-center animate-fade-in"
          title="Scroll Back to Top"
        >
          <ArrowUp className="w-5 h-5 text-white" />
        </button>
      )}

      {/* Persistent platform footer */}
      <footer className="bg-slate-950/40 backdrop-blur-xl border-t border-white/10 text-center py-6 text-xs text-slate-500 mt-auto font-mono">
        <p>© {new Date().getFullYear()} CS3492 Data Base Management Systems • Anna University R2021 Syllabus Study Guide</p>
      </footer>

    </div>
  );
}
