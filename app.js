/**
 * Kingdom Life Operations Dashboard
 */

const CONFIG = {
    githubUsername: 'ClawKingAI',
    refreshInterval: 300000,
    repos: ['kanbanflow', 'kanbanboard', 'Mission-Control']
};

document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
    animateCounters();
    startClock();
    loadData();
    setupEventListeners();
});

function initDashboard() {
    console.log('👑 Kingdom Life Dashboard initialized');
}

function setupEventListeners() {
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            target?.scrollIntoView({ behavior: 'smooth' });
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function toggleTheme() {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
}

function loadSavedTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') document.body.classList.add('light-theme');
}
loadSavedTheme();

function animateCounters() {
    document.querySelectorAll('.stat-value[data-target]').forEach(counter => {
        const target = parseInt(counter.dataset.target);
        animateValue(counter, 0, target, 2000);
    });
}

function animateValue(el, start, end, duration) {
    const range = end - start;
    const startTime = performance.now();
    
    function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(start + range * eased).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
    }
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                requestAnimationFrame(update);
                observer.unobserve(e.target);
            }
        });
    });
    observer.observe(el);
}

function startClock() {
    const update = () => {
        const el = document.getElementById('footerTime');
        if (el) el.textContent = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    update();
    setInterval(update, 1000);
}

const mockRepos = [
    { name: 'kanbanflow', desc: 'Task management workflow', stars: 12, forks: 3, lang: 'TypeScript', color: '#3178c6', updated: '2h ago' },
    { name: 'kanbanboard', desc: 'Visual project board', stars: 8, forks: 2, lang: 'JavaScript', color: '#f1e05a', updated: '5h ago' },
    { name: 'Mission-Control', desc: 'Operations dashboard', stars: 15, forks: 4, lang: 'Python', color: '#3572A5', updated: '1d ago' },
    { name: 'mobile-app', desc: 'React Native app', stars: 6, forks: 1, lang: 'React', color: '#61DAFB', updated: '2d ago' }
];

const mockTasks = [
    { id: 1, title: 'Update navigation component', priority: 'high', status: 'in-progress', assignee: 'DM' },
    { id: 2, title: 'Fix donation webhook', priority: 'urgent', status: 'open', assignee: 'CL' },
    { id: 3, title: 'Add analytics dashboard', priority: 'medium', status: 'open', assignee: 'JS' },
    { id: 4, title: 'Refactor API endpoints', priority: 'low', status: 'completed', assignee: 'DM' },
    { id: 5, title: 'Update documentation', priority: 'medium', status: 'in-progress', assignee: 'MK' }
];

const mockActivity = [
    { type: 'commit', message: 'feat: add dark mode', repo: 'kanbanflow', time: '10m ago', author: 'David Morgan' },
    { type: 'pr', message: 'Merge PR #42', repo: 'kanbanboard', time: '1h ago', author: 'Sarah Chen' },
    { type: 'issue', message: 'Fixed: mobile nav bug', repo: 'Mission-Control', time: '2h ago', author: 'John Smith' },
    { type: 'commit', message: 'docs: update README', repo: 'kanbanflow', time: '3h ago', author: 'David Morgan' },
    { type: 'pr', message: 'Review: auth changes', repo: 'kanbanboard', time: '5h ago', author: 'Mike Lee' }
];

function loadData() {
    renderRepos();
    renderTasks();
    renderActivity();
    renderProjects();
    initChart();
}

function renderRepos() {
    const c = document.getElementById('reposList');
    if (!c) return;
    c.innerHTML = mockRepos.map(r => `
        <div class="repo-item" onclick="window.open('https://github.com/${CONFIG.githubUsername}/${r.name}', '_blank')">
            <div class="repo-info">
                <div class="repo-name">${r.name}</div>
                <div class="repo-desc">${r.desc}</div>
                <div class="repo-meta">
                    <span class="repo-lang"><span class="lang-dot" style="background:${r.color}"></span>${r.lang}</span>
                    <span>${r.updated}</span>
                </div>
            </div>
            <div class="repo-stats">
                <span class="repo-stat">⭐ ${r.stars}</span>
                <span class="repo-stat">🔄 ${r.forks}</span>
            </div>
        </div>
    `).join('');
}

function renderTasks() {
    const c = document.getElementById('taskList');
    if (!c) return;
    c.innerHTML = mockTasks.map(t => `
        <li class="task-item">
            <span class="task-priority ${t.priority}"></span>
            <div class="task-content">
                <div class="task-title">${t.title}</div>
                <div class="task-meta">
                    <span>${t.assignee}</span>
                    <span class="task-status ${t.status}">${t.status}</span>
                </div>
            </div>
        </li>
    `).join('');
}

function renderActivity() {
    const c = document.getElementById('activityList');
    if (!c) return;
    const icons = { commit: '📝', pr: '🔀', issue: '🐛' };
    c.innerHTML = mockActivity.map(a => `
        <li class="activity-item ${a.type}">
            <div class="activity-icon">${icons[a.type]}</div>
            <div class="activity-content">
                <div class="activity-message">${a.message}</div>
                <div class="activity-meta">${a.repo} • ${a.author}</div>
            </div>
            <span class="activity-time">${a.time}</span>
        </li>
    `).join('');
}

function renderProjects() {
    const c = document.getElementById('projectsGrid');
    if (!c) return;
    const projects = [
        { name: 'Missions Platform', status: 'Active', progress: 78, icon: '🌍' },
        { name: 'Donation Portal', status: 'In Review', progress: 92, icon: '💰' },
        { name: 'Mobile App', status: 'Development', progress: 45, icon: '📱' },
        { name: 'Event Manager', status: 'Planning', progress: 23, icon: '📅' }
    ];
    c.innerHTML = projects.map(p => `
        <div class="project-card">
            <div class="project-image"><span class="icon-3d">${p.icon}</span></div>
            <div class="project-content">
                <div class="project-title">${p.name}</div>
                <div class="project-desc">${p.status}</div>
                <div class="project-meta">
                    <span>${p.progress}%</span>
                    <div style="flex:1;height:4px;background:rgba(255,255,255,0.1);border-radius:2px;margin-top:4px">
                        <div style="width:${p.progress}%;height:100%;background:linear-gradient(90deg,#673AB7,#9C27B0);border-radius:2px"></div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function initChart() {
    const ctx = document.getElementById('activityChart')?.getContext('2d');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
            datasets: [{ label: 'Commits', data: [12,19,15,25,22,30,28], borderColor: '#673AB7', backgroundColor: 'rgba(103,58,183,0.1)', tension: 0.4, fill: true }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9E9E9E' } }, y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#9E9E9E' } } }
        }
    });
    
    document.getElementById('commitCount').textContent = '151';
    document.getElementById('prCount').textContent = '23';
    document.getElementById('issueCount').textContent = '47';
    document.getElementById('contributorCount').textContent = '8';
}

console.log('👑 Dashboard v1.0 loaded');