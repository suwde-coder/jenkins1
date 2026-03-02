let allHomeworks = [];

async function fetchHomeworks() {
    const res = await fetch('/api/homework');
    allHomeworks = await res.json();
    renderHomeworks(allHomeworks);
    updateStats();
}

async function updateStats() {
    const res = await fetch('/api/stats');
    const data = await res.json();
    const statsPanel = document.getElementById('statsPanel');
    const percentage = data.total > 0 ? Math.round((data.completed / data.total) * 100) : 0;
    statsPanel.innerHTML = `
        <span>Toplam: <strong>${data.total}</strong></span> | 
        <span>Tamamlanan: <strong>${data.completed}</strong></span> | 
        <span>Başarı: <strong>%${percentage}</strong></span>
    `;
}

function renderHomeworks(homeworks) {
    const container = document.getElementById('listContainer');
    container.innerHTML = '';
    homeworks.forEach(h => {
        const div = document.createElement('div');
        div.className = `homework-item ${h.completed ? 'completed' : ''}`;
        div.innerHTML = `
            <div class="homework-info">
                <div class="title-row">
                    <h3>${h.title}</h3>
                    <span class="due-date">📅 ${h.dueDate}</span>
                </div>
                <p>${h.description}</p>
                ${h.attachmentUrl ? `<a href="${h.attachmentUrl}" target="_blank" class="attachment-link">🔗 Ek Bağlantı</a>` : ''}
            </div>
            <button onclick="toggleHomework(${h.id})">${h.completed ? 'Geri Al' : 'Tamamla'}</button>
        `;
        container.appendChild(div);
    });
}

async function addHomework() {
    const title = document.getElementById('homeworkTitle').value;
    const description = document.getElementById('homeworkDesc').value;
    const dueDate = document.getElementById('homeworkDate').value;
    const attachmentUrl = document.getElementById('attachmentUrl').value;

    if (!title) return alert('Başlık gerekli!');

    await fetch('/api/homework', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, dueDate, attachmentUrl })
    });

    document.getElementById('homeworkTitle').value = '';
    document.getElementById('homeworkDesc').value = '';
    document.getElementById('homeworkDate').value = '';
    document.getElementById('attachmentUrl').value = '';
    fetchHomeworks();
}

async function toggleHomework(id) {
    await fetch(`/api/homework/${id}`, { method: 'PATCH' });
    fetchHomeworks();
}

function filterHomeworks() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allHomeworks.filter(h =>
        h.title.toLowerCase().includes(query) ||
        h.description.toLowerCase().includes(query)
    );
    renderHomeworks(filtered);
}

function toggleTheme() {
    const isDark = document.getElementById('checkbox').checked;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
if (savedTheme === 'dark') {
    document.getElementById('checkbox').checked = true;
}

fetchHomeworks();
