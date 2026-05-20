import { Question, Unit } from '../types';

export function generateStandaloneHtml(units: Unit[], questions: Question[]): string {
  // Group questions by unit
  const htmlContentList = units.map(unit => {
    const unitQuestions = questions.filter(q => q.unitId === unit.id);
    const q2marks = unitQuestions.filter(q => q.type === '2marks');
    const q13marks = unitQuestions.filter(q => q.type === '13marks');
    const q15marks = unitQuestions.filter(q => q.type === '15marks');

    function renderQuestionBlock(q: Question, idx: number) {
      const keywordsHtml = q.keywords.map(kw => `<span class="kw-badge">${kw}</span>`).join(' ');
      const marksLabel = q.type === '2marks' ? '2 Marks' : q.type === '13marks' ? '13 Marks' : '15 Marks';
      const markingSchemeHtml = q.markingScheme 
        ? `<div class="marking-scheme">
            <strong>Anna University Evaluation Criteria:</strong>
            <ul style="list-style-type: circle; padding-left: 20px; margin-top: 5px;">
              ${q.markingScheme.map(item => `<li>${item}</li>`).join('')}
            </ul>
           </div>`
        : '';

      return `
        <div class="card ${q.type}">
          <div class="card-header">
            <span class="q-badge ${q.type}">${marksLabel}</span>
            <span class="q-num">Question ${idx + 1}</span>
          </div>
          <div class="question-text">${q.question}</div>
          
          <details class="answer-details">
            <summary class="answer-summary">Click to reveal answer</summary>
            <div class="answer-content">
              ${q.answer}
              ${markingSchemeHtml}
            </div>
          </details>
          
          <div class="keywords-row">
            <strong>Key Concepts:</strong> ${keywordsHtml}
          </div>
        </div>
      `;
    }

    return `
      <section class="unit-section" id="unit-${unit.id}">
        <div class="unit-header-block">
          <span class="unit-code">${unit.code}</span>
          <h2>${unit.title}</h2>
          <p class="unit-desc">${unit.description}</p>
        </div>

        <div class="question-group">
          <h3 class="group-title">Part A: Important 2-Mark Questions (Short Answers)</h3>
          ${q2marks.map((q, idx) => renderQuestionBlock(q, idx)).join('')}
        </div>

        <div class="question-group">
          <h3 class="group-title">Part B: Important 13-Mark Questions (Detailed Essays)</h3>
          ${q13marks.map((q, idx) => renderQuestionBlock(q, idx)).join('')}
        </div>

        <div class="question-group">
          <h3 class="group-title">Part C: Important 15-Mark Questions (Analytical / Scenario-Based)</h3>
          ${q15marks.map((q, idx) => renderQuestionBlock(q, idx)).join('')}
        </div>
      </section>
    `;
  }).join('<hr class="unit-divider" />');

  // Core HTML wrapper template
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CS3492 DBMS Standalone Exam Study Guide</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    :root {
      --primary: #2563eb;
      --primary-dark: #1d4ed8;
      --bg-main: #f8fafc;
      --card-bg: #ffffff;
      --text-dark: #0f172a;
      --text-muted: #475569;
      --border-color: #e2e8f0;
      
      --color-2m: #0f766e;
      --bg-2m: #f0fdfa;
      --color-13m: #2563eb;
      --bg-13m: #eff6ff;
      --color-15m: #7c3aed;
      --bg-15m: #f5f3ff;
    }

    body {
      font-family: 'Inter', sans-serif;
      background-color: var(--bg-main);
      color: var(--text-dark);
      line-height: 1.6;
      margin: 0;
      padding: 0;
    }

    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 40px 20px;
    }

    header {
      background: linear-gradient(135deg, #1e293b, #0f172a);
      color: white;
      padding: 50px 30px;
      border-radius: 16px;
      margin-bottom: 40px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      position: relative;
      overflow: hidden;
    }

    header::after {
      content: '';
      position: absolute;
      top: -10%;
      right: -10%;
      width: 300px;
      height: 300px;
      background: radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%);
      border-radius: 50%;
    }

    .sup-title {
      font-family: 'JetBrains Mono', monospace;
      color: #38bdf8;
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin: 0 0 10px 0;
      font-weight: 500;
    }

    header h1 {
      font-size: 2.2rem;
      font-weight: 700;
      margin: 0 0 15px 0;
      line-height: 1.2;
    }

    header p {
      color: #94a3b8;
      font-size: 1.1rem;
      margin: 0;
      max-width: 700px;
    }

    .controls-panel {
      background-color: white;
      padding: 20px;
      border-radius: 12px;
      border: 1px solid var(--border-color);
      margin-bottom: 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
    }

    .action-btn {
      background-color: var(--primary);
      color: white;
      border: none;
      padding: 10px 20px;
      font-weight: 500;
      border-radius: 8px;
      cursor: pointer;
      font-family: 'Inter', sans-serif;
      transition: background-color 0.2s;
    }

    .action-btn:hover {
      background-color: var(--primary-dark);
    }

    /* Index list styling */
    .index-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
      margin-top: 15px;
      width: 100%;
    }

    .index-item {
      padding: 10px;
      background-color: #f1f5f9;
      border-radius: 8px;
      text-decoration: none;
      color: var(--text-dark);
      font-weight: 550;
      font-size: 0.85rem;
      text-align: center;
      transition: background-color 0.2s;
      border: 1px solid #e2e8f0;
    }

    .index-item:hover {
      background-color: #e2e8f0;
    }

    .unit-section {
      margin-bottom: 50px;
    }

    .unit-header-block {
      background-color: #ffffff;
      padding: 25px;
      border-radius: 12px;
      border-left: 5px solid var(--primary);
      box-shadow: 0 1px 3px rgba(0,0,0,0.02);
      margin-bottom: 30px;
    }

    .unit-code {
      font-family: 'JetBrains Mono', monospace;
      color: var(--primary);
      font-weight: 600;
      font-size: 0.9rem;
      letter-spacing: 1px;
    }

    .unit-header-block h2 {
      margin: 5px 0 10px 0;
      font-size: 1.6rem;
      color: var(--text-dark);
    }

    .unit-desc {
      color: var(--text-muted);
      margin: 0;
      font-size: 0.95rem;
    }

    .question-group {
      margin-bottom: 35px;
    }

    .group-title {
      font-size: 1.15rem;
      font-weight: 600;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 8px;
      margin-bottom: 20px;
      color: #1e293b;
    }

    /* Card styling */
    .card {
      background-color: var(--card-bg);
      border-radius: 12px;
      border: 1px solid var(--border-color);
      padding: 25px;
      margin-bottom: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.01);
    }

    .card.2marks { border-left: 4px solid var(--color-2m); }
    .card.13marks { border-left: 4px solid var(--color-13m); }
    .card.15marks { border-left: 4px solid var(--color-15m); }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .q-badge {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 3px 8px;
      border-radius: 4px;
      font-family: 'JetBrains Mono', monospace;
    }

    .q-badge.2marks { color: var(--color-2m); background-color: var(--bg-2m); }
    .q-badge.13marks { color: var(--color-13m); background-color: var(--bg-13m); }
    .q-badge.15marks { color: var(--color-15m); background-color: var(--bg-15m); }

    .q-num {
      font-family: 'JetBrains Mono', monospace;
      color: var(--text-muted);
      font-size: 0.8rem;
    }

    .question-text {
      font-size: 1.05rem;
      font-weight: 600;
      color: var(--text-dark);
      margin-bottom: 15px;
    }

    .answer-details {
      background-color: #f8fafc;
      border-radius: 8px;
      border: 1px solid var(--border-color);
      overflow: hidden;
    }

    .answer-summary {
      padding: 12px 20px;
      font-weight: 500;
      color: var(--primary);
      cursor: pointer;
      user-select: none;
      outline: none;
      background-color: #f1f5f9;
      transition: background-color 0.2s;
    }

    .answer-summary:hover {
      background-color: #e2e8f0;
    }

    .answer-content {
      padding: 20px;
      border-top: 1px solid var(--border-color);
      font-size: 0.95rem;
      color: #334155;
    }

    .answer-content pre {
      background-color: #0f172a;
      color: #f8fafc;
      padding: 15px;
      border-radius: 8px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      overflow-x: auto;
      margin: 15px 0;
    }

    .answer-content table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
      font-size: 0.85rem;
    }

    .answer-content th, .answer-content td {
      border: 1px solid var(--border-color);
      padding: 10px;
      text-align: left;
    }

    .answer-content th {
      background-color: #f1f5f9;
      font-weight: 600;
    }

    .marking-scheme {
      background-color: #fffbeb;
      border: 1px solid #fef3c7;
      color: #92400e;
      padding: 15px;
      border-radius: 8px;
      font-size: 0.85rem;
      margin-top: 20px;
    }

    .keywords-row {
      margin-top: 15px;
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .kw-badge {
      background-color: #e2e8f0;
      color: var(--text-muted);
      padding: 2px 6px;
      border-radius: 4px;
      margin-right: 5px;
      font-family: 'JetBrains Mono', monospace;
      display: inline-block;
    }

    .unit-divider {
      border: 0;
      height: 1px;
      background: linear-gradient(to right, transparent, var(--border-color), transparent);
      margin: 60px 0;
    }

    footer {
      border-top: 1px solid var(--border-color);
      text-align: center;
      padding: 30px 0;
      color: var(--text-muted);
      font-size: 0.85rem;
      margin-top: 60px;
    }

    /* Print styling */
    @media print {
      body {
        background-color: white;
        color: black;
      }
      .container {
        max-width: 100%;
        padding: 0;
      }
      .controls-panel, .answer-summary, .action-btn {
        display: none !important;
      }
      .answer-details {
        border: none;
      }
      .answer-content {
        display: block !important;
        padding: 0;
        border: none;
      }
      .card {
        page-break-inside: avoid;
        box-shadow: none;
        border: 1px solid #ccc;
      }
      .unit-section {
        page-break-before: always;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="sup-title">Anna University Syllabi Regulations R2021</div>
      <h1>CS3492 Database Management Systems</h1>
      <p>Official offline revision companion. Interactive study guide compiling critical 2-mark, 13-mark, and 15-mark questions spanning Units I through V with full exemplary solutions.</p>
    </header>

    <div class="controls-panel">
      <div>
        <button class="action-btn" onclick="toggleAllAnswers(true)">Expand All Solutions</button>
        <button class="action-btn" onclick="toggleAllAnswers(false)" style="background-color: #64748b;">Collapse All</button>
      </div>
      <div class="index-list">
        ${units.map(u => `<a href="#unit-${u.id}" class="index-item">${u.code}: ${u.title.split(' ')[0]}</a>`).join('')}
      </div>
    </div>

    ${htmlContentList}

    <footer>
      <p>Database Management Systems Study Guide (CS3492). Exported dynamically on ${new Date().toLocaleDateString()} from your Interactive App Companion.</p>
    </footer>
  </div>

  <script>
    function toggleAllAnswers(expand) {
      const detailsElements = document.querySelectorAll('details.answer-details');
      detailsElements.forEach(details => {
        details.open = expand;
      });
    }
  </script>
</body>
</html>
`;
}
