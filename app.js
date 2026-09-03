// ==========================================
// Pharm Hub Web Edition - Application Core
// Replicating all screens, calculators, data & state
// ==========================================

// Global Mock & LocalStorage State
const appState = {
  theme: localStorage.getItem('pharm_theme') || 'light',
  user: {
    name: 'Christopher Victor',
    matric: 'PHARM/2021/3042',
    institution: 'University of Benin',
    faculty: 'Faculty of Pharmacy',
    level: '300L',
    department: 'Pharmaceutics',
    email: '21victorchris@gmail.com',
    phone: '+2347079057773'
  },
  courses: [
    {
      code: "PHA 101",
      title: "Introduction to Pharmacy & Profession",
      department: "General Pharmacy",
      level: "100L",
      semester: "First Semester",
      units: 2,
      description: "Fundamental introduction to the history, ethics, branches of pharmacy, official pharmacopoeias (BP, USP), and professional role of pharmacists."
    },
    {
      code: "PHT 201",
      title: "Physical Pharmaceutics & Calculations",
      department: "Pharmaceutics",
      level: "200L",
      semester: "First Semester",
      units: 3,
      description: "Thermodynamics of dissolution, buffer capacity, micromeritics, alligation alternate method, isotonicity and child dose formulations."
    },
    {
      code: "PHA 202",
      title: "Introductory Pharmacology & ANS",
      department: "Pharmacology",
      level: "200L",
      semester: "Second Semester",
      units: 3,
      description: "Receptor theory, pharmacokinetics ADME, cholinergic and adrenergic autonomic nervous system pharmacology."
    },
    {
      code: "PCH 301",
      title: "Pharmaceutical Chemistry & SAR",
      department: "Pharmaceutical Chemistry",
      level: "300L",
      semester: "First Semester",
      units: 3,
      description: "Structure-Activity Relationships (SAR) of beta-lactams, NSAIDs, stereochemistry, partition coefficients, and spectroscopy assays."
    },
    {
      code: "PCG 302",
      title: "Pharmacognosy & Phytochemistry",
      department: "Pharmacognosy",
      level: "300L",
      semester: "Second Semester",
      units: 3,
      description: "Extraction of secondary plant metabolites: cardiac glycosides, alkaloids, tannins, TLC profiling and herbal standardisation."
    },
    {
      code: "CLN 401",
      title: "Clinical Pharmacy & Therapeutics I",
      department: "Clinical Pharmacy",
      level: "400L",
      semester: "First Semester",
      units: 4,
      description: "Pharmacotherapy of cardiovascular disorders, hypertension, diabetes mellitus, antimicrobial stewardship and therapeutic drug monitoring."
    }
  ],
  resources: [
    { id: 'r1', title: 'Comprehensive Pharmacology ANS Summary', course: 'PHA 202', type: 'Lecture Note', level: '200L', size: '2.4 MB' },
    { id: 'r2', title: 'Pharmaceutics Alligation & Dilution Handbook', course: 'PHT 201', type: 'Study Guide', level: '200L', size: '1.8 MB' },
    { id: 'r3', title: 'Medicinal Chemistry SAR Cheat-Sheet', course: 'PCH 301', type: 'PDF Handout', level: '300L', size: '3.1 MB' },
    { id: 'r4', title: 'Official Compendia & Monograph SOP Guide', course: 'PHA 101', type: 'Lecture Note', level: '100L', size: '1.2 MB' },
    { id: 'r5', title: 'Clinical Therapeutics Cardiology Notes', course: 'CLN 401', type: 'Study Guide', level: '400L', size: '4.5 MB' }
  ],
  practicals: [
    {
      id: 'p1',
      courseCode: 'PHT 201',
      title: 'Preparation & Quality Control of Paracetamol Paediatric Suspension',
      category: 'Compounding & Pharmaceutics',
      objective: 'Formulate an oral paracetamol suspension using compound tragacanth as suspending agent with rheological quality testing.',
      steps: ['Weigh 2.4g Paracetamol BP and 1.5g Compound Tragacanth powder', 'Triturate in a clean porcelain mortar until uniform', 'Add 20mL glycerol to form a smooth paste', 'Dilute with distilled water to 100mL']
    },
    {
      id: 'p2',
      courseCode: 'PCH 301',
      title: 'Assay of Aspirin (Acetylsalicylic Acid) via Back Titration',
      category: 'Pharmaceutical Chemistry & QC',
      objective: 'Determine percentage purity of commercial aspirin tablets according to BP standards using 0.5M NaOH and 0.5M HCl back titration.',
      steps: ['Weigh 20 tablets and powder finely', 'Dissolve 0.5g in 30mL 0.5M NaOH and boil gently for 10 mins', 'Cool and back titrate excess NaOH with 0.5M HCl using phenolphthalein']
    },
    {
      id: 'p3',
      courseCode: 'PCG 302',
      title: 'Phytochemical Screening for Alkaloids & Cardiac Glycosides',
      category: 'Pharmacognosy & Phytochemistry',
      objective: 'Identify presence of active alkaloids using Mayer\'s, Dragendorff\'s, and Wagner\'s chemical reagents.',
      steps: ['Extract plant leaf powder with 10% ammoniacal chloroform', 'Acidify with 2M H2SO4', 'Add 2 drops of Dragendorff reagent and record orange-red precipitate']
    }
  ],
  quizzes: [
    {
      id: 'q1',
      title: 'Pharmacology ANS & Receptor Dynamics',
      course: 'PHA 202',
      questionsCount: 10,
      timeMinutes: 15,
      questions: [
        {
          question: 'Which antidote is specifically indicated for organophosphate poisoning to reactivate acetylcholinesterase?',
          options: ['Atropine sulphate', 'Pralidoxime (2-PAM)', 'Physostigmine', 'Neostigmine'],
          correct: 1,
          rationale: 'Pralidoxime binds to organophosphates and pulls the inhibitor off acetylcholinesterase, reactivating the enzyme before aging occurs.'
        },
        {
          question: 'Which adrenergic receptor subtype is primarily located on the cardiac myocardium causing increased inotropy?',
          options: ['Alpha-1', 'Alpha-2', 'Beta-1', 'Beta-2'],
          correct: 2,
          rationale: 'Beta-1 receptors are predominant in the heart and increase cardiac heart rate and contractile force.'
        }
      ]
    },
    {
      id: 'q2',
      title: 'Pharmaceutics Calculations & Compounding',
      course: 'PHT 201',
      questionsCount: 8,
      timeMinutes: 12,
      questions: [
        {
          question: 'What method of calculation is used when mixing two different strengths of ointment to obtain an intermediate strength?',
          options: ['Alligation Alternate', 'Young\'s Rule', 'Henderson-Hasselbalch', 'Noyes-Whitney'],
          correct: 0,
          rationale: 'Alligation Alternate is the arithmetic method used to calculate proportions of different strength preparations to produce a desired intermediate concentration.'
        }
      ]
    }
  ],
  tasks: [
    { id: 1, text: 'Review PHA 202 Autonomic Nervous System notes', completed: false, due: 'Today' },
    { id: 2, text: 'Complete PHT 201 Alligation Practice Equations', completed: true, due: 'Yesterday' },
    { id: 3, text: 'Write QC Laboratory Report for Aspirin Back Titration', completed: false, due: 'In 2 days' }
  ],
  opportunities: [
    { title: 'May & Baker Industrial Pharmacy Internship 2026', type: 'Industrial Internship', location: 'Ikeja, Lagos, Nigeria', deadline: '30 Sept 2026' },
    { title: 'FIP Young Pharmacists Global Scholarship Award', type: 'International Scholarship', location: 'The Hague, Netherlands / Remote', deadline: '15 Oct 2026' },
    { title: 'PSN National Pharmacy Student Essay Competition', type: 'Academic Competition', location: 'Abuja, Nigeria', deadline: '25 Nov 2026' }
  ],
  drugs: [
    { name: 'Digoxin', brand: 'Lanoxin', class: 'Cardiac Glycoside', indication: 'Heart Failure, Atrial Fibrillation', warning: 'Narrow therapeutic index. Monitor potassium to prevent toxicity.' },
    { name: 'Ciprofloxacin', brand: 'Cipro, Ciproxin', class: 'Fluoroquinolone Antibiotic', indication: 'Bacterial infections, Typhoid, UTI', warning: 'Chelates with divalent cations (Ca2+, Mg2+, Fe2+). Avoid dairy.' },
    { name: 'Lisinopril', brand: 'Zestril, Prinivil', class: 'ACE Inhibitor', indication: 'Hypertension, Heart Failure', warning: 'May cause persistent dry cough due to bradykinin buildup; contraindicated in pregnancy.' },
    { name: 'Metformin', brand: 'Glucophage', class: 'Biguanide Antidiabetic', indication: 'Type 2 Diabetes Mellitus', warning: 'Risk of lactic acidosis in severe renal impairment. Withhold before iodinated contrast.' }
  ]
};

// ==========================================
// Navigation & Screen Controller
// ==========================================
function navigateTo(screenId) {
  document.querySelectorAll('.screen-view').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.mobile-nav-item').forEach(n => n.classList.remove('active'));

  const targetScreen = document.getElementById(`screen-${screenId}`);
  if (targetScreen) {
    targetScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update headers
  const titles = {
    home: ['Home Dashboard', 'Pharmacy curriculum, pearls & study tools'],
    courses: ['Course Catalog', 'Full undergraduate syllabus (100L - 500L)'],
    practice: ['Practice & Exams', 'Timed quizzes, past questions & test drills'],
    resources: ['Resource Library', 'Lecture notes, PDFs, guides & study materials'],
    practicals: ['Lab & Practicals', 'Experimental SOPs, QC calculations & viva prep'],
    planner: ['Study Planner & Timetable', 'Task manager & weekly lecture schedule'],
    ai: ['PharmAI Clinical Tutor', 'Intelligent pharmacy assistant & calculations tutor'],
    cgpa: ['CGPA Tracker & Forecaster', 'Academic honors, grade calculation & goals'],
    attendance: ['Academic Tracker', '75% mandatory attendance compliance'],
    calculators: ['Clinical Calculators', 'Infusion, Alligation, CrCl, BSA & Dilution tools'],
    drug_reference: ['Pocket Clinical Formulary', 'High-yield pharmacology & clinical warnings'],
    lab_timer: ['Laboratory Multi-Timer', 'Dissolution timing & titration stopwatch'],
    study_games: ['Pharmacy Study Games', 'Gamified pharmacology & compounding drills'],
    email_hub: ['Academic Email Hub', 'Formal templates for lecturers & references'],
    explore: ['Explore Opportunities', 'Internships, scholarships & grants'],
    profile: ['Student Profile', 'Academic info & credentials'],
    settings: ['Settings', 'App customization & local cache'],
    about: ['About Pharm Hub', 'Creator story & platform vision']
  };

  if (titles[screenId]) {
    document.getElementById('pageTitle').textContent = titles[screenId][0];
    document.getElementById('pageSubtitle').textContent = titles[screenId][1];
  }

  // Highlight active sidebar item
  document.querySelectorAll('.nav-item').forEach(btn => {
    if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(screenId)) {
      btn.classList.add('active');
    }
  });

  // Highlight active mobile bottom nav item
  document.querySelectorAll('.mobile-nav-item').forEach(btn => {
    if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(screenId)) {
      btn.classList.add('active');
    }
  });
}

// ==========================================
// Theme Engine
// ==========================================
function toggleTheme() {
  const current = document.body.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', next);
  localStorage.setItem('pharm_theme', next);
  document.getElementById('themeIcon').textContent = next === 'dark' ? 'light_mode' : 'dark_mode';
  const settingSelect = document.getElementById('settingThemeSelect');
  if (settingSelect) settingSelect.value = next;
}

function applyThemeSetting(mode) {
  document.body.setAttribute('data-theme', mode);
  localStorage.setItem('pharm_theme', mode);
  document.getElementById('themeIcon').textContent = mode === 'dark' ? 'light_mode' : 'dark_mode';
}

// ==========================================
// Renderers for Core Screens
// ==========================================
function renderCourses(list = appState.courses) {
  const grid = document.getElementById('coursesGrid');
  const homeList = document.getElementById('homeCoursesList');
  if (!grid) return;

  grid.innerHTML = list.map(c => `
    <div class="card" style="border: 1px solid var(--border-color); display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span class="badge badge-green">${c.code}</span>
          <span class="badge badge-yellow">${c.level} • ${c.units} Units</span>
        </div>
        <h3 style="font-size: 15px; font-weight: 800; margin-bottom: 6px;">${c.title}</h3>
        <p style="font-size: 12px; color: var(--text-muted); line-height: 1.4;">${c.description}</p>
      </div>
      <div style="margin-top: 14px; display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 11px; font-weight: 700; color: var(--primary);">${c.department}</span>
        <button class="btn btn-secondary" style="padding: 4px 10px; font-size: 12px;" onclick="viewCourseDetails('${c.code}')">View Syllabus</button>
      </div>
    </div>
  `).join('');

  if (homeList) {
    homeList.innerHTML = appState.courses.slice(0, 3).map(c => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: var(--surface-variant); border-radius: 8px; cursor: pointer;" onclick="viewCourseDetails('${c.code}')">
        <div>
          <div style="font-weight: 700; font-size: 13px;">${c.code}: ${c.title}</div>
          <div style="font-size: 11px; color: var(--text-muted);">${c.department} • ${c.level}</div>
        </div>
        <span class="material-symbols-outlined" style="color: var(--primary); font-size: 18px;">arrow_forward</span>
      </div>
    `).join('');
  }
}

function filterCourses(level, tabBtn) {
  if (tabBtn) {
    tabBtn.parentElement.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    tabBtn.classList.add('active');
  }
  if (level === 'All') {
    renderCourses(appState.courses);
  } else {
    renderCourses(appState.courses.filter(c => c.level === level));
  }
}

function renderPracticals() {
  const grid = document.getElementById('practicalsGrid');
  const homeList = document.getElementById('homePracticalsList');
  if (!grid) return;

  grid.innerHTML = appState.practicals.map(p => `
    <div class="card">
      <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
        <span class="badge badge-green">${p.courseCode}</span>
        <span class="badge badge-blue">${p.category}</span>
      </div>
      <h3 style="font-size: 15px; font-weight: 800; margin-bottom: 6px;">${p.title}</h3>
      <p style="font-size: 12px; color: var(--text-muted);">${p.objective}</p>
      <div style="margin-top: 12px; padding: 10px; background: var(--surface-variant); border-radius: 8px;">
        <strong style="font-size: 11px; text-transform: uppercase; color: var(--primary);">Standard SOP Steps:</strong>
        <ol style="font-size: 12px; margin-left: 18px; margin-top: 4px;">
          ${p.steps.map(s => `<li>${s}</li>`).join('')}
        </ol>
      </div>
    </div>
  `).join('');

  if (homeList) {
    homeList.innerHTML = appState.practicals.map(p => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: var(--surface-variant); border-radius: 8px; cursor: pointer;" onclick="navigateTo('practicals')">
        <div>
          <div style="font-weight: 700; font-size: 13px;">${p.courseCode}: ${p.title}</div>
          <div style="font-size: 11px; color: var(--text-muted);">${p.category}</div>
        </div>
        <span class="material-symbols-outlined" style="color: var(--primary); font-size: 18px;">science</span>
      </div>
    `).join('');
  }
}

function renderResources(list = appState.resources) {
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;

  grid.innerHTML = list.map(r => `
    <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span class="badge badge-green">${r.course}</span>
          <span class="badge badge-yellow">${r.type}</span>
        </div>
        <h4 style="font-size: 14px; font-weight: 800; margin-bottom: 4px;">${r.title}</h4>
        <div style="font-size: 11px; color: var(--text-muted);">${r.level} • ${r.size} • Verified Academic</div>
      </div>
      <button class="btn btn-secondary" style="margin-top: 12px; width: 100%; font-size: 12px;" onclick="downloadResourceMock('${r.title}')">
        <span class="material-symbols-outlined" style="font-size: 16px;">download</span>
        <span>Download Offline</span>
      </button>
    </div>
  `).join('');
}

function filterResources(type, tabBtn) {
  if (tabBtn) {
    tabBtn.parentElement.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    tabBtn.classList.add('active');
  }
  if (type === 'All') {
    renderResources(appState.resources);
  } else {
    renderResources(appState.resources.filter(r => r.type === type));
  }
}

function renderQuizzes() {
  const list = document.getElementById('quizzesList');
  if (!list) return;

  list.innerHTML = appState.quizzes.map((q, idx) => `
    <div style="padding: 14px; background: var(--surface-variant); border-radius: 10px; display: flex; justify-content: space-between; align-items: center;">
      <div>
        <span class="badge badge-green">${q.course}</span>
        <h4 style="font-size: 14px; font-weight: 800; margin-top: 4px;">${q.title}</h4>
        <div style="font-size: 11px; color: var(--text-muted);">${q.questionsCount} Questions • ${q.timeMinutes} Minutes</div>
      </div>
      <button class="btn btn-primary" style="padding: 6px 14px; font-size: 12px;" onclick="loadQuiz(${idx})">Start Test</button>
    </div>
  `).join('');
}

function loadQuiz(index) {
  const q = appState.quizzes[index];
  const container = document.getElementById('activeQuizContainer');
  if (!container || !q) return;

  container.innerHTML = `
    <div style="width: 100%; text-align: left;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span class="badge badge-green">${q.course}</span>
        <span style="font-size: 12px; font-weight: bold; color: var(--primary);">Question 1 of ${q.questions.length}</span>
      </div>
      <h3 style="font-size: 15px; font-weight: 800; margin-bottom: 14px;">${q.questions[0].question}</h3>
      <div style="display: flex; flex-direction: column; gap: 8px;">
        ${q.questions[0].options.map((opt, optIdx) => `
          <button class="btn btn-secondary" style="text-align: left; justify-content: flex-start; padding: 10px;" onclick="submitQuizAnswer(${index}, 0, ${optIdx})">
            <strong>${String.fromCharCode(65 + optIdx)}.</strong> &nbsp; ${opt}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function submitQuizAnswer(quizIdx, qIdx, selectedOpt) {
  const q = appState.quizzes[quizIdx].questions[qIdx];
  const isCorrect = selectedOpt === q.correct;
  const container = document.getElementById('activeQuizContainer');

  container.innerHTML = `
    <div style="width: 100%; text-align: left;">
      <div style="padding: 12px; background: ${isCorrect ? 'var(--primary-container)' : '#fee2e2'}; border-radius: 8px; margin-bottom: 14px;">
        <h4 style="color: ${isCorrect ? 'var(--on-primary-container)' : '#b91c1c'}; font-size: 16px;">
          ${isCorrect ? ' Correct Answer! (+1 Mark)' : ' Incorrect Answer (0 Marks)'}
        </h4>
        <p style="font-size: 13px; margin-top: 6px; color: var(--text-main);"><strong>Clinical Rationale:</strong> ${q.rationale}</p>
      </div>
      <button class="btn btn-primary" onclick="loadQuiz(${quizIdx})">Retake Quiz</button>
    </div>
  `;
}

function renderTasks() {
  const list = document.getElementById('plannerTasksList');
  if (!list) return;

  list.innerHTML = appState.tasks.map(t => `
    <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px; background: var(--surface-variant); border-radius: 8px;">
      <div style="display: flex; align-items: center; gap: 10px;">
        <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="toggleTask(${t.id})" style="accent-color: var(--primary);">
        <span style="font-size: 13px; font-weight: 600; text-decoration: ${t.completed ? 'line-through' : 'none'}; color: ${t.completed ? 'var(--text-muted)' : 'var(--text-main)'};">${t.text}</span>
      </div>
      <span class="badge badge-yellow" style="font-size: 10px;">${t.due}</span>
    </div>
  `).join('');
}

function toggleTask(id) {
  const task = appState.tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    renderTasks();
  }
}

function promptAddTask() {
  const text = prompt('Enter your study task or lecture deadline:');
  if (text) {
    appState.tasks.unshift({
      id: Date.now(),
      text,
      completed: false,
      due: 'This Week'
    });
    renderTasks();
  }
}

function renderTimetable() {
  const list = document.getElementById('timetableList');
  if (!list) return;

  const slots = [
    { day: 'Monday', time: '09:00 - 11:00 AM', course: 'PHA 202: Pharmacology Lecture', venue: 'Pharm Lecture Theatre 1' },
    { day: 'Tuesday', time: '11:00 - 02:00 PM', course: 'PHT 201: Compounding Practical', venue: 'Pharmaceutics Laboratory 2' },
    { day: 'Wednesday', time: '10:00 - 12:00 PM', course: 'PCH 301: Medicinal Chemistry', venue: 'Faculty Main Auditorium' },
    { day: 'Thursday', time: '02:00 - 05:00 PM', course: 'PCG 302: Phytochemistry Lab', venue: 'Pharmacognosy Research Lab' }
  ];

  list.innerHTML = slots.map(s => `
    <div style="padding: 10px; border-left: 3px solid var(--primary); background: var(--surface-variant); border-radius: 4px 8px 8px 4px;">
      <div style="display: flex; justify-content: space-between; font-size: 11px; font-weight: bold; color: var(--primary);">
        <span>${s.day}</span>
        <span>${s.time}</span>
      </div>
      <div style="font-size: 13px; font-weight: 700; margin-top: 2px;">${s.course}</div>
      <div style="font-size: 11px; color: var(--text-muted);">${s.venue}</div>
    </div>
  `).join('');
}

function renderAttendance() {
  const grid = document.getElementById('attendanceGrid');
  if (!grid) return;

  const courses = [
    { code: 'PHA 202', name: 'Pharmacology', attended: 18, total: 20, pct: 90 },
    { code: 'PHT 201', name: 'Pharmaceutics', attended: 21, total: 24, pct: 87.5 },
    { code: 'PCH 301', name: 'Med Chem', attended: 16, total: 20, pct: 80 },
    { code: 'PCG 302', name: 'Pharmacognosy', attended: 19, total: 20, pct: 95 },
    { code: 'CLN 401', name: 'Clinical I', attended: 14, total: 16, pct: 87.5 }
  ];

  grid.innerHTML = courses.map(c => `
    <div class="card" style="border: 1px solid var(--border-color);">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span class="badge badge-green">${c.code}</span>
        <span class="badge ${c.pct >= 75 ? 'badge-green' : 'badge-yellow'}">${c.pct}%</span>
      </div>
      <h4 style="font-size: 14px; font-weight: 800; margin-top: 8px;">${c.name}</h4>
      <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">${c.attended} of ${c.total} Lectures Attended</div>
      <div style="height: 6px; background: var(--border-color); border-radius: 3px; margin-top: 10px; overflow: hidden;">
        <div style="width: ${c.pct}%; height: 100%; background: ${c.pct >= 75 ? 'var(--primary)' : 'var(--secondary)'};"></div>
      </div>
      <div style="font-size: 11px; font-weight: 700; color: ${c.pct >= 75 ? 'var(--primary)' : 'var(--accent-amber)'}; margin-top: 8px;">
        ${c.pct >= 75 ? ' Exam Clearance Guaranteed' : ' Warning: Approaching 75% Cutoff'}
      </div>
    </div>
  `).join('');
}

function renderFormulary(list = appState.drugs) {
  const grid = document.getElementById('formularyGrid');
  if (!grid) return;

  grid.innerHTML = list.map(d => `
    <div class="card" style="border: 1px solid var(--border-color);">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span class="badge badge-green">${d.class}</span>
        <span style="font-size: 11px; font-weight: bold; color: var(--text-muted);">${d.brand}</span>
      </div>
      <h3 style="font-size: 16px; font-weight: 800; margin-top: 6px; color: var(--primary);">${d.name}</h3>
      <p style="font-size: 13px; font-weight: 600; margin-top: 4px;"><strong>Indications:</strong> ${d.indication}</p>
      <div style="margin-top: 10px; padding: 8px 12px; background: var(--surface-variant); border-radius: 6px; font-size: 12px; color: var(--text-main);">
        <strong>⚠️ Clinical Warning:</strong> ${d.warning}
      </div>
    </div>
  `).join('');
}

function filterFormulary(query) {
  if (!query) {
    renderFormulary(appState.drugs);
  } else {
    renderFormulary(appState.drugs.filter(d => 
      d.name.toLowerCase().includes(query.toLowerCase()) || 
      d.brand.toLowerCase().includes(query.toLowerCase()) ||
      d.class.toLowerCase().includes(query.toLowerCase())
    ));
  }
}

function renderOpportunities() {
  const grid = document.getElementById('opportunitiesGrid');
  if (!grid) return;

  grid.innerHTML = appState.opportunities.map(o => `
    <div class="card" style="border: 1px solid var(--border-color);">
      <span class="badge badge-blue">${o.type}</span>
      <h3 style="font-size: 15px; font-weight: 800; margin-top: 8px;">${o.title}</h3>
      <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">📍 ${o.location}</div>
      <div style="font-size: 12px; color: var(--accent-amber); font-weight: bold; margin-top: 4px;">⏳ Deadline: ${o.deadline}</div>
      <button class="btn btn-primary" style="margin-top: 12px; width: 100%; font-size: 12px;" onclick="alert('Application details opened!')">View Opportunity</button>
    </div>
  `).join('');
}

function renderEmailTemplates() {
  const list = document.getElementById('emailTemplatesList');
  if (!list) return;

  const templates = [
    { title: 'Exam Script & CA Grade Review Request', subject: 'Request for CA Script Review - PHA 301', body: 'Dear Dr. Adeyemi,\n\nI hope this email finds you well. I am writing to respectfully request a brief consultation regarding my Continuous Assessment score for PHA 301.\n\nThank you very much.\n\nSincerely,\nChristopher Victor' },
    { title: 'Laboratory Absence & Makeup Clearance', subject: 'Excused Absence Notification & Makeup Lab Request', body: 'Dear Practical Coordinator,\n\nI am writing to formally request makeup session clearance for the PHT 201 Practical held on Tuesday due to medical reasons.\n\nAttached is my medical certificate.\n\nRespectfully,\nChristopher Victor' },
    { title: 'Academic Reference & Letter of Recommendation', subject: 'Recommendation Letter Request for Industrial Internship', body: 'Dear Professor,\n\nI hope this email finds you in good health. I am applying for the May & Baker Industrial Internship 2026 and would be deeply honoured if you could serve as my academic referee.\n\nBest regards,\nChristopher Victor' }
  ];

  list.innerHTML = templates.map((t, idx) => `
    <div style="padding: 10px; background: var(--surface-variant); border-radius: 8px; cursor: pointer;" onclick="loadEmailTemplate(${idx})">
      <div style="font-size: 13px; font-weight: 700;">${t.title}</div>
      <div style="font-size: 11px; color: var(--text-muted);">${t.subject}</div>
    </div>
  `).join('');

  window.loadedEmailTemplates = templates;
}

function loadEmailTemplate(idx) {
  const t = window.loadedEmailTemplates[idx];
  if (t) {
    document.getElementById('emailSubject').value = t.subject;
    document.getElementById('emailBody').value = t.body;
  }
}

function copyEmailToClipboard() {
  const subject = document.getElementById('emailSubject').value;
  const body = document.getElementById('emailBody').value;
  const text = `Subject: ${subject}\n\n${body}`;
  navigator.clipboard.writeText(text).then(() => {
    alert('Email text copied to clipboard!');
  });
}

function renderSemesters() {
  const list = document.getElementById('semesterBreakdownList');
  if (!list) return;

  const sems = [
    { name: '100L First Semester', gpa: 4.88, units: 22 },
    { name: '100L Second Semester', gpa: 4.75, units: 20 },
    { name: '200L First Semester', gpa: 4.90, units: 24 },
    { name: '200L Second Semester', gpa: 4.80, units: 22 },
    { name: '300L First Semester', gpa: 4.78, units: 22 }
  ];

  list.innerHTML = sems.map(s => `
    <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: var(--surface-variant); border-radius: 8px;">
      <div>
        <div style="font-weight: 700; font-size: 13px;">${s.name}</div>
        <div style="font-size: 11px; color: var(--text-muted);">${s.units} Registered Units</div>
      </div>
      <div style="font-weight: 800; font-size: 15px; color: var(--primary);">${s.gpa.toFixed(2)} GPA</div>
    </div>
  `).join('');
}

// ==========================================
// Clinical Calculators Engine
// ==========================================
function switchCalcTab(tabId, btn) {
  if (btn) {
    btn.parentElement.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  }
  ['infusion', 'alligation', 'crcl', 'bsa', 'dilution'].forEach(id => {
    const el = document.getElementById(`calc-${id}`);
    if (el) el.style.display = id === tabId ? 'block' : 'none';
  });
}

function runInfusionCalc() {
  const volume = parseFloat(document.getElementById('infVolume').value) || 0;
  const hours = parseFloat(document.getElementById('infHours').value) || 1;
  const dropFactor = parseFloat(document.getElementById('infDropFactor').value) || 20;

  const flowRateMlHr = volume / hours;
  const dropsPerMin = (volume * dropFactor) / (hours * 60);

  document.getElementById('infusionResult').innerHTML = `
    📊 Result: Flow Rate = ${flowRateMlHr.toFixed(1)} mL/hour <br>
    💧 Drip Rate = ${Math.round(dropsPerMin)} drops/min (gtt/min)
  `;
}

function runAlligationCalc() {
  const high = parseFloat(document.getElementById('alligHigh').value) || 0;
  const low = parseFloat(document.getElementById('alligLow').value) || 0;
  const target = parseFloat(document.getElementById('alligTarget').value) || 0;

  if (target <= low || target >= high) {
    document.getElementById('alligationResult').innerHTML = `⚠️ Target (${target}%) must be strictly between ${low}% and ${high}%.`;
    return;
  }

  const partsHigh = target - low;
  const partsLow = high - target;
  const totalParts = partsHigh + partsLow;

  document.getElementById('alligationResult').innerHTML = `
    🧪 Alligation Ratio: <br>
    • Mix <strong>${partsHigh} parts</strong> of ${high}% stock <br>
    • With <strong>${partsLow} parts</strong> of ${low}% stock <br>
    (Total = ${totalParts} parts ratio: ${(partsHigh/totalParts*100).toFixed(1)}% vs ${(partsLow/totalParts*100).toFixed(1)}%)
  `;
}

function runCrclCalc() {
  const age = parseFloat(document.getElementById('crclAge').value) || 45;
  const weight = parseFloat(document.getElementById('crclWeight').value) || 70;
  const scr = parseFloat(document.getElementById('crclScr').value) || 1.0;
  const gender = document.getElementById('crclGender').value;

  let crcl = ((140 - age) * weight) / (72 * scr);
  if (gender === 'female') crcl *= 0.85;

  let stage = 'Normal Renal Function (&ge;90 mL/min)';
  if (crcl < 15) stage = 'Stage 5: Kidney Failure (<15 mL/min)';
  else if (crcl < 30) stage = 'Stage 4: Severe Impairment (15-29 mL/min)';
  else if (crcl < 60) stage = 'Stage 3: Moderate Impairment (30-59 mL/min)';
  else if (crcl < 90) stage = 'Stage 2: Mild Impairment (60-89 mL/min)';

  document.getElementById('crclResult').innerHTML = `
    🫘 Estimated CrCl = <strong>${crcl.toFixed(1)} mL/min</strong> <br>
    Clinical Status: ${stage}
  `;
}

function runBsaCalc() {
  const height = parseFloat(document.getElementById('bsaHeight').value) || 170;
  const weight = parseFloat(document.getElementById('bsaWeight').value) || 65;

  const bsa = Math.sqrt((height * weight) / 3600);

  document.getElementById('bsaResult').innerHTML = `
    📏 Calculated BSA = <strong>${bsa.toFixed(2)} m²</strong> (Mosteller Formula)
  `;
}

function runDilutionCalc() {
  const c1 = parseFloat(document.getElementById('dilC1').value) || 1;
  const c2 = parseFloat(document.getElementById('dilC2').value) || 0;
  const v2 = parseFloat(document.getElementById('dilV2').value) || 100;

  const v1 = (c2 * v2) / c1;
  const solventRequired = v2 - v1;

  document.getElementById('dilutionResult').innerHTML = `
    🧪 Stock Volume Required (V1) = <strong>${v1.toFixed(1)} mL</strong> of ${c1}% stock <br>
    💧 Add <strong>${solventRequired.toFixed(1)} mL</strong> of diluent/water to reach ${v2} mL of ${c2}%.
  `;
}

// ==========================================
// Lab Timer & Stopwatch
// ==========================================
let timerInterval = null;
let timerSeconds = 15 * 60;

function updateTimerDisplay() {
  const mins = Math.floor(timerSeconds / 60);
  const secs = timerSeconds % 60;
  document.getElementById('timerDisplay').textContent = 
    `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      alert('🔔 Laboratory Timer Finished!');
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer(mins) {
  pauseTimer();
  timerSeconds = mins * 60;
  updateTimerDisplay();
}

let swInterval = null;
let swDeciseconds = 0;
const laps = [];

function updateSwDisplay() {
  const totalSecs = Math.floor(swDeciseconds / 10);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  const deci = swDeciseconds % 10;
  document.getElementById('stopwatchDisplay').textContent = 
    `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${deci}`;
}

function startStopwatch() {
  if (swInterval) return;
  swInterval = setInterval(() => {
    swDeciseconds++;
    updateSwDisplay();
  }, 100);
}

function pauseStopwatch() {
  clearInterval(swInterval);
  swInterval = null;
}

function recordLap() {
  const current = document.getElementById('stopwatchDisplay').textContent;
  laps.unshift(current);
  const container = document.getElementById('lapHistory');
  if (container) {
    container.innerHTML = laps.map((l, i) => `<div>Lap ${laps.length - i}: <strong>${l}</strong></div>`).join('');
  }
}

function resetStopwatch() {
  pauseStopwatch();
  swDeciseconds = 0;
  laps.length = 0;
  updateSwDisplay();
  const container = document.getElementById('lapHistory');
  if (container) container.innerHTML = '';
}

// ==========================================
// PharmAI Study Tutor Chat Engine
// ==========================================
function sendAiMessage() {
  const input = document.getElementById('aiUserInput');
  const query = input.value.trim();
  if (!query) return;

  const history = document.getElementById('chatHistory');
  
  // User bubble
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-bubble user';
  userMsg.textContent = query;
  history.appendChild(userMsg);
  input.value = '';

  // Simulate intelligent response
  setTimeout(() => {
    let reply = `Here is the clinical pharmacy analysis for "${query}":\n\n`;
    if (query.toLowerCase().includes('alligation')) {
      reply += `Alligation Alternate is a mathematical tool to calculate proportions when mixing two different strengths to achieve a target concentration:\nFormula: (High - Target) parts of lower strength, and (Target - Low) parts of higher strength.`;
    } else if (query.toLowerCase().includes('digoxin')) {
      reply += `Digoxin is a cardiac glycoside with positive inotropy and negative chronotropy. Monitor potassium closely since hypokalemia causes fatal digoxin arrhythmias.`;
    } else if (query.toLowerCase().includes('ace') || query.toLowerCase().includes('lisinopril')) {
      reply += `ACE Inhibitors (e.g. Lisinopril, Enalapril) inhibit Angiotensin Converting Enzyme, reducing Angiotensin II and aldosterone. Side effects include dry cough (bradykinin) and hyperkalemia.`;
    } else {
      reply += `In pharmaceutical sciences, this concept is central to academic syllabi and clinical boards. Always cross-check British Pharmacopoeia (BP) monographs and patient organ clearances (CrCl) for accurate dosing.`;
    }

    const botMsg = document.createElement('div');
    botMsg.className = 'chat-bubble bot';
    botMsg.innerHTML = reply.replace(/\n/g, '<br>');
    history.appendChild(botMsg);
    history.scrollTop = history.scrollHeight;
  }, 400);

  history.scrollTop = history.scrollHeight;
}

// Global search handler
function handleGlobalSearch(q) {
  if (!q.trim()) return;
  const match = appState.courses.find(c => c.code.toLowerCase().includes(q.toLowerCase()) || c.title.toLowerCase().includes(q.toLowerCase()));
  if (match) {
    navigateTo('courses');
  }
}

function viewCourseDetails(code) {
  alert(`Course Syllabus for ${code}:\n\nDetailed lecture modules, laboratory SOPs, and past question archives loaded in offline study view.`);
}

function downloadResourceMock(title) {
  alert(`"${title}" downloaded and saved to your local offline library!`);
}

function openCreateCourseModal() {
  const code = prompt('Enter Course Code (e.g. PHA 305):');
  const title = prompt('Enter Course Title:');
  if (code && title) {
    appState.courses.unshift({
      code,
      title,
      department: 'Pharmaceutics',
      level: '300L',
      semester: 'First Semester',
      units: 3,
      description: 'Custom added academic pharmacy course.'
    });
    renderCourses();
    alert('Course added successfully!');
  }
}

function openUploadModal() {
  const title = prompt('Enter Material Title (e.g. Pharmacology ANS Lecture Handout):');
  if (title) {
    appState.resources.unshift({
      id: 'r_' + Date.now(),
      title,
      course: 'PHA 202',
      type: 'PDF Handout',
      level: '200L',
      size: '2.5 MB'
    });
    renderResources();
    alert('Material published to library!');
  }
}

// Initializer
window.addEventListener('DOMContentLoaded', () => {
  // Apply stored theme
  if (appState.theme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = 'light_mode';
  }

  renderCourses();
  renderPracticals();
  renderResources();
  renderQuizzes();
  renderTasks();
  renderTimetable();
  renderAttendance();
  renderFormulary();
  renderOpportunities();
  renderEmailTemplates();
  renderSemesters();
  runInfusionCalc();
});
