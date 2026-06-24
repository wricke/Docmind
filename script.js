console.log('DocuMind app initialized');

let hasParsed = false;
let currentPage = 'homePage';

function initTheme() {
    const savedTheme = localStorage.getItem('documind-theme');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeButton(true);
    } else {
        updateThemeButton(false);
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('documind-theme', isDark ? 'dark' : 'light');
    updateThemeButton(isDark);
}

function updateThemeButton(isDark) {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    
    const icon = themeToggle.querySelector('.theme-icon');
    const text = themeToggle.querySelector('span:last-child');
    
    if (isDark) {
        icon.textContent = '☀️';
        text.textContent = '浅色模式';
    } else {
        icon.textContent = '🌙';
        text.textContent = '深色模式';
    }
}

function showPage(pageId) {
    console.log('showPage called with:', pageId);
    
    if (pageId === currentPage) {
        console.log('Already on page:', pageId);
        return;
    }

    const pages = document.querySelectorAll('.page-section');
    const navItems = document.querySelectorAll('.nav-item');

    pages.forEach(page => page.classList.remove('active'));
    navItems.forEach(item => item.classList.remove('active'));

    const targetPage = document.getElementById(pageId);
    const targetNav = document.querySelector(`[data-page="${pageId}"]`);

    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        console.log('Switched to page:', pageId);
        
        if (hasParsed) {
            updatePageContent(pageId);
        } else if (pageId !== 'homePage' && pageId !== 'uploadPage') {
            showEmptyState(pageId);
        }
    } else {
        console.warn('Target page not found:', pageId);
    }

    if (targetNav) {
        targetNav.classList.add('active');
    }

    history.pushState({ page: pageId }, '', `#${pageId}`);
}

function showEmptyState(pageId) {
    const contentDivs = {
        'structurePage': ['structure-empty', 'structure-content'],
        'notesPage': ['notes-empty', 'notes-content-full'],
        'cardsPage': ['cards-empty', 'cards-content'],
        'outlinePage': ['outline-empty', 'outline-content'],
        'exportPage': ['export-empty', 'export-content']
    };

    if (contentDivs[pageId]) {
        const [emptyId, contentId] = contentDivs[pageId];
        const emptyDiv = document.getElementById(emptyId);
        const contentDiv = document.getElementById(contentId);
        
        if (emptyDiv) emptyDiv.style.display = 'flex';
        if (contentDiv) contentDiv.style.display = 'none';
    }
}

function updatePageContent(pageId) {
    const contentDivs = {
        'structurePage': ['structure-empty', 'structure-content'],
        'notesPage': ['notes-empty', 'notes-content-full'],
        'cardsPage': ['cards-empty', 'cards-content'],
        'outlinePage': ['outline-empty', 'outline-content'],
        'exportPage': ['export-empty', 'export-content']
    };

    if (contentDivs[pageId]) {
        const [emptyId, contentId] = contentDivs[pageId];
        const emptyDiv = document.getElementById(emptyId);
        const contentDiv = document.getElementById(contentId);
        
        if (emptyDiv) emptyDiv.style.display = 'none';
        if (contentDiv) contentDiv.style.display = 'block';
    }
}

function loadSamplePaper() {
    console.log('Loading sample paper...');
    const uploadArea = document.getElementById('upload-area');
    const fileCardsContainer = document.getElementById('file-cards-container');
    
    if (uploadArea) uploadArea.style.display = 'none';
    if (fileCardsContainer) fileCardsContainer.style.display = 'block';
}

function startParsing() {
    console.log('Starting parsing...');
    const fileCardsContainer = document.getElementById('file-cards-container');
    const parseProgressContainer = document.getElementById('parse-progress-container');
    
    if (fileCardsContainer) fileCardsContainer.style.display = 'none';
    if (parseProgressContainer) parseProgressContainer.style.display = 'block';

    simulateParsing();
}

function simulateParsing() {
    let progress = 0;
    const progressFill = document.getElementById('progress-fill');
    const progressPercentage = document.getElementById('progress-percentage');
    const steps = ['step1-status', 'step2-status', 'step3-status', 'step4-status', 'step5-status'];
    
    const stepMessages = ['处理中...', '处理中...', '处理中...', '处理中...', '处理中...'];
    const completeMessages = ['已完成', '已完成', '已完成', '已完成', '已完成'];

    const interval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress > 100) progress = 100;

        if (progressFill) progressFill.style.width = `${progress}%`;
        if (progressPercentage) progressPercentage.textContent = `${Math.round(progress)}%`;

        const stepIndex = Math.min(Math.floor(progress / 20), 4);
        for (let i = 0; i <= stepIndex; i++) {
            const stepElement = document.getElementById(steps[i]);
            if (stepElement) {
                stepElement.textContent = i === stepIndex && progress % 20 !== 0 ? stepMessages[i] : completeMessages[i];
                stepElement.style.color = '#4A9B7D';
            }
        }

        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                finishParsing();
            }, 500);
        }
    }, 300);
}

function finishParsing() {
    console.log('Parsing completed');
    hasParsed = true;
    
    const parseProgressContainer = document.getElementById('parse-progress-container');
    const parseCompleteContainer = document.getElementById('parse-complete-container');
    
    if (parseProgressContainer) parseProgressContainer.style.display = 'none';
    if (parseCompleteContainer) parseCompleteContainer.style.display = 'block';
}

function toggleCard(card) {
    card.classList.toggle('expanded');
    const hintText = card.querySelector('.card-hint-text');
    if (hintText) {
        if (card.classList.contains('expanded')) {
            hintText.textContent = '点击收起答案';
        } else {
            hintText.textContent = '点击查看答案';
        }
    }
}

function initCardsInteraction() {
    const cardsContainer = document.querySelector('.flashcards-grid');
    if (cardsContainer) {
        cardsContainer.addEventListener('click', function (e) {
            const card = e.target.closest('.flashcard');
            if (!card) return;
            toggleCard(card);
        });
    }
}

function copyNotes() {
    const notesContent = document.getElementById('notes-content-brief');
    if (notesContent) {
        navigator.clipboard.writeText(notesContent.innerText).then(() => {
            showToast('笔记已复制到剪贴板');
        }).catch(err => {
            console.error('Failed to copy:', err);
        });
    }
}

function downloadMarkdownNotes() {
    const notesContent = document.getElementById('notes-content-detailed') || document.getElementById('notes-content-brief');
    if (notesContent) {
        const content = notesContent.innerText;
        downloadFile(content, 'literature-notes.md', 'text/markdown');
    }
}

function downloadFlashcards() {
    const cards = document.querySelectorAll('.flashcard');
    let content = '# 复习卡片\n\n';
    
    cards.forEach((card, index) => {
        const question = card.querySelector('.card-question h4')?.innerText || '';
        const answer = card.querySelector('.card-answer p')?.innerText || '';
        content += `## 卡片 ${index + 1}\n\n**问题：** ${question}\n\n**答案：** ${answer}\n\n---\n\n`;
    });
    
    downloadFile(content, 'flashcards.md', 'text/markdown');
}

function downloadOutline() {
    const outlineItems = document.querySelectorAll('.outline-item');
    let content = '# 汇报提纲\n\n';
    
    outlineItems.forEach((item, index) => {
        const title = item.querySelector('.outline-content-item h3')?.innerText || '';
        const desc = item.querySelector('.outline-content-item p')?.innerText || '';
        content += `${index + 1}. **${title}**\n\n${desc}\n\n`;
    });
    
    downloadFile(content, 'presentation-outline.md', 'text/markdown');
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('文件已下载');
}

function showToast(message) {
    const toast = document.getElementById('toast-message');
    if (toast) {
        const toastText = toast.querySelector('.toast-text');
        if (toastText) toastText.textContent = message;
        toast.style.display = 'flex';
        setTimeout(() => {
            toast.style.display = 'none';
        }, 2000);
    }
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = item.getAttribute('data-page');
            if (pageId) {
                showPage(pageId);
            }
        });
    });
}

function initUploadActions() {
    const uploadBtn = document.querySelector('.upload-btn');
    const fileInput = document.getElementById('file-input');
    
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => {
            fileInput.click();
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                loadSamplePaper();
            }
        });
    }

    const uploadArea = document.getElementById('upload-area');
    if (uploadArea) {
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            if (e.dataTransfer && e.dataTransfer.files.length > 0) {
                loadSamplePaper();
            }
        });
    }
}

function initNotesToolbar() {
    const briefBtn = document.getElementById('notes-brief');
    const detailedBtn = document.getElementById('notes-detailed');
    const briefContent = document.getElementById('notes-content-brief');
    const detailedContent = document.getElementById('notes-content-detailed');

    if (briefBtn) {
        briefBtn.addEventListener('click', () => {
            briefBtn.classList.add('active');
            detailedBtn?.classList.remove('active');
            if (briefContent) briefContent.style.display = 'block';
            if (detailedContent) detailedContent.style.display = 'none';
        });
    }

    if (detailedBtn) {
        detailedBtn.addEventListener('click', () => {
            detailedBtn.classList.add('active');
            briefBtn?.classList.remove('active');
            if (detailedContent) detailedContent.style.display = 'block';
            if (briefContent) briefContent.style.display = 'none';
        });
    }

    const copyBtn = document.getElementById('copy-notes-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', copyNotes);
    }

    const downloadBtn = document.getElementById('download-notes-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadMarkdownNotes);
    }
}

function initCardsActions() {
    const downloadBtn = document.getElementById('download-cards-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadFlashcards);
    }
}

function initExportActions() {
    const downloadNotesBtn = document.querySelector('.export-card:nth-child(1) .export-btn');
    const copyBtn = document.querySelector('.export-card:nth-child(2) .export-btn');
    const downloadCardsBtn = document.querySelector('.export-card:nth-child(3) .export-btn');
    const downloadOutlineBtn = document.querySelector('.export-card:nth-child(4) .export-btn');

    if (downloadNotesBtn) {
        downloadNotesBtn.addEventListener('click', downloadMarkdownNotes);
    }
    if (copyBtn) {
        copyBtn.addEventListener('click', copyNotes);
    }
    if (downloadCardsBtn) {
        downloadCardsBtn.addEventListener('click', downloadFlashcards);
    }
    if (downloadOutlineBtn) {
        downloadOutlineBtn.addEventListener('click', downloadOutline);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded - Initializing DocuMind');
    
    initTheme();
    initNavigation();
    initUploadActions();
    initNotesToolbar();
    initCardsActions();
    initCardsInteraction();
    initExportActions();
    
    showPage('homePage');
    
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.page) {
            showPage(e.state.page);
        }
    });
});
