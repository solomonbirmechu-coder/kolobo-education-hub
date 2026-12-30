
document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    const globalLangSelect = document.getElementById('global-lang-select');

    // Screens
    const loginScreen = document.getElementById('login-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');
    const subjectDetailScreen = document.getElementById('subject-detail-screen');
    const aiChatScreen = document.getElementById('ai-chat-screen');
    const mainBottomNav = document.getElementById('main-bottom-nav');

    // Login Elements
    const loginForm = document.getElementById('login-form');
    const guestLoginBtn = document.getElementById('guest-login-btn');
    const googleLoginBtn = document.getElementById('google-login-btn');
    const roleBtns = document.querySelectorAll('.role-btn');
    const togglePassIcon = document.getElementById('toggle-pass-icon');
    const loginPassInput = document.getElementById('login-pass');

    // Dashboard Elements
    const gradePills = document.querySelectorAll('.grade-pill');
    const subjectsContainer = document.getElementById('subjects-container');
    const selectedGradeLabel = document.getElementById('selected-grade-label');

    // Subject Detail Elements
    const resTabs = document.querySelectorAll('.res-tab');
    const resourceContentArea = document.getElementById('resource-content-area');

    // AI Chat Elements
    const chatMessages = document.getElementById('chat-messages');
    const aiChatForm = document.getElementById('ai-chat-form');
    const aiUserInput = document.getElementById('ai-user-input');
    const chipBtns = document.querySelectorAll('.chip-btn');

    let currentLang = 'en';
    let currentGrade = '9';
    let selectedSubjectName = 'Mathematics';
    let currentResType = 'book';

    const translations = {
        en: {
            loginTitle: 'Welcome Back!', loginSub: 'Sign in to continue your 3D learning journey',
            student: 'Student', teacher: 'Teacher', remember: 'Remember me', forgot: 'Forgot Password?',
            signIn: 'Sign In', orText: 'OR CONTINUE WITH', guest: 'Guest Mode',
            noAcc: "Don't have an account?", createAcc: 'Create Account',
            greeting: 'Hello, Scholar! 👋', sub: 'Ready to master your subjects today?',
            aiDesc: '24/7 Homework help, summaries & explanations',
            gradeTitle: 'Select Grade Level', subjTitle: 'Curriculum Subjects'
        },
        om: {
            loginTitle: 'Baga Nagaan Deebitan!', loginSub: 'Barnoota keessan itti fufuuf seenaa',
            student: 'Barataa', teacher: 'Barsiisaa', remember: 'Na yaadadhu', forgot: 'Jecha icciitii dagattanii?',
            signIn: 'Seeni (Login)', orText: 'YKN KANAAN SEENAA', guest: 'Akka Keessummaatti',
            noAcc: 'Akkaawuntii hin qabdanii?', createAcc: 'Haaraa Banadhu',
            greeting: 'Akkam Barataa! 👋', sub: "Har'a maal barachuu barbaadda?",
            aiDesc: 'Gargaarsa hojii manaa fi ibsa yeroo hunda',
            gradeTitle: 'Kutaa Filadhu', subjTitle: 'Gosoota Barnootaa'
        },
        am: {
            loginTitle: 'እንኳን በደህና መጡ!', loginSub: 'ትምህርትዎን ለመቀጠል ይግቡ',
            student: 'ተማሪ', teacher: 'መምህር', remember: 'አስታውሰኝ', forgot: 'የይለፍ ቃል ረሱ?',
            signIn: 'ግባ (Login)', orText: 'ወይም በዚህ ይቀጥሉ', guest: 'እንደ እንግዳ ይግቡ',
            noAcc: 'መለያ የለዎትም?', createAcc: 'አዲስ ይክፈቱ',
            greeting: 'ሰላም ተማሪ! 👋', sub: 'ዛሬ ምን መማር ይፈልጋሉ?',
            aiDesc: 'የቤት ስራ እገዛ እና ማብራሪያ 24/7',
            gradeTitle: 'ክፍል ይምረጡ', subjTitle: 'የትምህርት ዓይነቶች'
        }
    };

    const subjectsData = [
        { name: 'Mathematics', icon: 'fa-square-root-variable', color: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', chapters: '12 Chapters', progress: '75%' },
        { name: 'Biology', icon: 'fa-dna', color: 'linear-gradient(135deg, #10b981, #047857)', chapters: '9 Chapters', progress: '88%' },
        { name: 'Physics', icon: 'fa-atom', color: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', chapters: '10 Chapters', progress: '60%' },
        { name: 'Chemistry', icon: 'fa-flask', color: 'linear-gradient(135deg, #f59e0b, #b45309)', chapters: '8 Chapters', progress: '82%' },
        { name: 'English', icon: 'fa-language', color: 'linear-gradient(135deg, #06b6d4, #0e7490)', chapters: '14 Units', progress: '90%' },
        { name: 'Geography', icon: 'fa-globe-africa', color: 'linear-gradient(135deg, #ec4899, #be185d)', chapters: '7 Chapters', progress: '50%' },
        { name: 'History', icon: 'fa-landmark', color: 'linear-gradient(135deg, #f97316, #c2410c)', chapters: '9 Chapters', progress: '65%' },
        { name: 'Afaan Oromoo', icon: 'fa-book', color: 'linear-gradient(135deg, #14b8a6, #0f766e)', chapters: '10 Boqonnaa', progress: '95%' },
        { name: 'አማርኛ', icon: 'fa-pen-nib', color: 'linear-gradient(135deg, #eab308, #a16207)', chapters: '10 ምዕራፎች', progress: '85%' },
        { name: 'ICT / Computer', icon: 'fa-laptop-code', color: 'linear-gradient(135deg, #6366f1, #4338ca)', chapters: '8 Chapters', progress: '70%' }
    ];

    function showScreen(screenToShow) {
        [loginScreen, dashboardScreen, subjectDetailScreen, aiChatScreen].forEach(s => s.classList.remove('active'));
        screenToShow.classList.add('active');
        if (screenToShow === loginScreen) {
            mainBottomNav.classList.add('hidden');
        } else {
            mainBottomNav.classList.remove('hidden');
        }
    }

    function updateLanguageUI() {
        const t = translations[currentLang];
        document.getElementById('login-title').textContent = t.loginTitle;
        document.getElementById('login-subtitle').textContent = t.loginSub;
        document.getElementById('role-student').textContent = t.student;
        document.getElementById('role-teacher').textContent = t.teacher;
        document.getElementById('remember-text').textContent = t.remember;
        document.getElementById('forgot-text').textContent = t.forgot;
        document.getElementById('login-btn-text').textContent = t.signIn;
        document.getElementById('or-text').textContent = t.orText;
        document.getElementById('guest-text').textContent = t.guest;
        document.getElementById('no-account-text').textContent = t.noAcc;
        document.getElementById('create-account-link').textContent = t.createAcc;
        document.getElementById('dash-greeting').textContent = t.greeting;
        document.getElementById('dash-sub').textContent = t.sub;
        document.getElementById('ai-promo-desc').textContent = t.aiDesc;
        document.getElementById('grade-title').textContent = t.gradeTitle;
        document.getElementById('subjects-title').textContent = t.subjTitle;
    }

    function renderSubjects() {
        subjectsContainer.innerHTML = '';
        subjectsData.forEach(subj => {
            const card = document.createElement('div');
            card.className = 'subject-card';
            card.innerHTML = `
                <div class="subj-icon-3d" style="background: ${subj.color}">
                    <i class="fas ${subj.icon}"></i>
                </div>
                <div>
                    <h4>${subj.name}</h4>
                    <p>Grade ${currentGrade} • ${subj.chapters}</p>
                    <div class="progress-bar-bg">
                        <div class="progress-fill" style="width: ${subj.progress}; background: ${subj.color}"></div>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => {
                selectedSubjectName = subj.name;
                document.getElementById('detail-subject-title').textContent = subj.name;
                document.getElementById('detail-subject-grade').textContent = `Grade ${currentGrade} • Ethiopian New Curriculum`;
                renderResourceContent();
                showScreen(subjectDetailScreen);
            });
            subjectsContainer.appendChild(card);
        });
    }

    function renderResourceContent() {
        resourceContentArea.innerHTML = '';
        const chapters = [
            { num: 'Unit 1', title: `Introduction to ${selectedSubjectName}`, desc: 'Fundamental principles, definitions, and core curriculum objectives for Grade ' + currentGrade + '.' },
            { num: 'Unit 2', title: `Core Concepts & Applications`, desc: 'Detailed step-by-step formulas, diagrams, and real-world Ethiopian curriculum examples.' },
            { num: 'Unit 3', title: `Advanced Analysis & Review`, desc: 'Exam preparation exercises, teacher solutions, and key summary points.' }
        ];

        chapters.forEach(ch => {
            let badgeLabel = currentResType === 'book' ? '📖 Student Textbook' : (currentResType === 'guide' ? '👨‍🏫 Teacher Guide & Answers' : '⚡ AI Smart Summary');
            const card = document.createElement('div');
            card.className = 'chapter-card';
            card.innerHTML = `
                <h4>${ch.num}: ${ch.title}</h4>
                <p><strong>[${badgeLabel}]</strong> — ${ch.desc}</p>
                <div class="chapter-actions">
                    <button type="button" class="mini-action-btn read-btn"><i class="fas fa-book-reader"></i> Read Now</button>
                    <button type="button" class="mini-action-btn ask-ai-topic-btn"><i class="fas fa-robot"></i> Ask AI</button>
                </div>
            `;
            card.querySelector('.ask-ai-topic-btn').addEventListener('click', () => {
                showScreen(aiChatScreen);
                addChatMessage(`Explain ${ch.num}: ${ch.title} in ${selectedSubjectName} (Grade ${currentGrade})`, 'user');
                setTimeout(() => generateAIResponse(`${selectedSubjectName} ${ch.title}`), 600);
            });
            card.querySelector('.read-btn').addEventListener('click', () => {
                alert(`📖 Opening ${selectedSubjectName} (Grade ${currentGrade}) - ${ch.num} (${badgeLabel})!`);
            });
            resourceContentArea.appendChild(card);
        });
    }

    // Resource Tab Switcher
    resTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            resTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentResType = tab.getAttribute('data-res');
            renderResourceContent();
        });
    });

    // AI Chat Logic
    function addChatMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender === 'user' ? 'user-msg' : 'ai-msg'}`;
        msgDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function generateAIResponse(query) {
        let reply = `🤖 <strong>Kolobo AI Explanation:</strong><br>Here is a clear breakdown for <em>"${query}"</em>:<br>1. <strong>Core Concept:</strong> Focuses on the main principles in Grade ${currentGrade} curriculum.<br>2. <strong>Key Tip:</strong> Review the unit summary and practice past exam questions.<br><br><em>Would you like a 3-question quiz on this topic?</em>`;
        if (query.toLowerCase().includes('2x + 6 = 14')) {
            reply = `🧮 <strong>Step-by-Step Math Solution:</strong><br>Equation: <code>2x + 6 = 14</code><br><strong>Step 1:</strong> Subtract 6 from both sides → <code>2x = 14 - 6</code> → <code>2x = 8</code><br><strong>Step 2:</strong> Divide both sides by 2 → <code>x = 8 / 2</code><br>✅ <strong>Answer: x = 4</strong>`;
        } else if (query.toLowerCase().includes('photosynthesis')) {
            reply = `🌿 <strong>Photosynthesis (Short Note):</strong><br>Plants use <strong>sunlight, water (H₂O), and carbon dioxide (CO₂)</strong> inside chlorophyll to produce <strong>glucose (food)</strong> and release <strong>oxygen (O₂)</strong>.<br><em>Afaan Oromoo:</em> Biqiloonni ifa aduu, bishaanii fi CO₂ fayyadamuun nyaata ofii qopheeffatu.`;
        }
        addChatMessage(reply, 'ai');
    }

    aiChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = aiUserInput.value.trim();
        if (!text) return;
        addChatMessage(text, 'user');
        aiUserInput.value = '';
        setTimeout(() => generateAIResponse(text), 500);
    });

    chipBtns.forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.getAttribute('data-prompt');
            addChatMessage(prompt, 'user');
            setTimeout(() => generateAIResponse(prompt), 500);
        });
    });

    // Global Controls
    globalLangSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        updateLanguageUI();
    });

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        themeIcon.className = body.classList.contains('light-mode') ? 'fas fa-moon' : 'fas fa-sun';
    });

    roleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            roleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    togglePassIcon.addEventListener('click', () => {
        const type = loginPassInput.getAttribute('type') === 'password' ? 'text' : 'password';
        loginPassInput.setAttribute('type', type);
        togglePassIcon.className = type === 'password' ? 'fas fa-eye toggle-pass' : 'fas fa-eye-slash toggle-pass';
    });

    // Navigation Triggers
    loginForm.addEventListener('submit', (e) => { e.preventDefault(); renderSubjects(); showScreen(dashboardScreen); });
    guestLoginBtn.addEventListener('click', () => { renderSubjects(); showScreen(dashboardScreen); });
    googleLoginBtn.addEventListener('click', () => { renderSubjects(); showScreen(dashboardScreen); });
    document.getElementById('open-ai-btn').addEventListener('click', () => showScreen(aiChatScreen));
    document.getElementById('nav-ai').addEventListener('click', () => showScreen(aiChatScreen));
    document.getElementById('nav-home').addEventListener('click', () => showScreen(dashboardScreen));
    document.getElementById('nav-library').addEventListener('click', () => { renderResourceContent(); showScreen(subjectDetailScreen); });
    document.getElementById('nav-exam').addEventListener('click', () => alert('📝 Smart Exam Center: Step 4 irratti qormaata (Timed Quiz &amp; Instant Results) as keessatti ijaarra!'));
    document.getElementById('back-from-subject').addEventListener('click', () => showScreen(dashboardScreen));
    document.getElementById('back-from-ai').addEventListener('click', () => showScreen(dashboardScreen));
    document.getElementById('nav-logout').addEventListener('click', () => showScreen(loginScreen));

    gradePills.forEach(pill => {
        pill.addEventListener('click', () => {
            gradePills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentGrade = pill.getAttribute('data-grade');
            selectedGradeLabel.textContent = `Grade ${currentGrade}`;
            renderSubjects();
        });
    });
});
