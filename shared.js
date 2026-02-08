window.toggleSidebar = () => {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
};

window.navigateWithId = (page) => {
    const urlParams = new URLSearchParams(window.location.search);
    const puppyId = urlParams.get('id');
    window.location.href = `${page}?id=${puppyId}`;
};

const injectNavigation = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const puppyId = urlParams.get('id');
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';

    const sidebarHTML = `
        <div class="sidebar-overlay" id="sidebar-overlay" onclick="toggleSidebar()"></div>
        <aside class="sidebar" id="sidebar">
            <div class="logo">Brio<span>.</span></div>
            <ul class="sidebar-links">
                <li><a href="#" onclick="navigateWithId('dashboard.html')" class="${currentPage === 'dashboard.html' ? 'active' : ''}"><span>🏠</span> Dashboard</a></li>
                <li><a href="#" onclick="navigateWithId('phases.html')" class="${currentPage === 'phases.html' ? 'active' : ''}"><span>📈</span> Fases</a></li>
                <li><a href="#" onclick="navigateWithId('training.html')" class="${currentPage === 'training.html' || currentPage === 'training-detail.html' ? 'active' : ''}"><span>🎾</span> Entrenamiento</a></li>
                <li><a href="#" onclick="navigateWithId('journal.html')" class="${currentPage === 'journal.html' ? 'active' : ''}"><span>📖</span> Diario</a></li>
                <li><a href="#" onclick="navigateWithId('agenda.html')" class="${currentPage === 'agenda.html' ? 'active' : ''}"><span>📅</span> Agenda</a></li>
                <li><a href="#" onclick="navigateWithId('gallery.html')" class="${currentPage === 'gallery.html' ? 'active' : ''}"><span>📸</span> Galería</a></li>
                <li><a href="#" onclick="navigateWithId('tips.html')" class="${currentPage === 'tips.html' ? 'active' : ''}"><span>💡</span> Tips</a></li>
                <li><a href="#" onclick="navigateWithId('nutrition.html')" class="${currentPage === 'nutrition.html' ? 'active' : ''}"><span>🦴</span> Comida</a></li>
                <li style="margin-top: auto;"><a href="index.html" style="opacity: 0.8; font-size: 0.9rem;"><span>🏠</span> Mis Perros</a></li>
                <li><a href="#" onclick="navigateWithId('disclaimer.html')" class="${currentPage === 'disclaimer.html' ? 'active' : ''}" style="opacity: 0.5; font-size: 0.8rem;">Legal</a></li>
            </ul>
        </aside>
    `;

    const navbarHTML = `
        <nav class="navbar">
            <button class="sidebar-toggle" onclick="toggleSidebar()">☰</button>
            <div class="logo" onclick="window.location.href='index.html'" style="cursor:pointer;">Brio<span>.</span></div>
            <div style="display: flex; gap: 8px; align-items: center;">
                <div id="puppy-name-display" class="puppy-badge">Cachorro</div>
                <button onclick="deleteCurrentPuppy()" class="btn-delete-modern" title="Eliminar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </div>
        </nav>
    `;

    document.body.insertAdjacentHTML('afterbegin', sidebarHTML + navbarHTML);

    // Initial name display
    const puppies = JSON.parse(localStorage.getItem('puppies') || '[]');
    const puppy = puppies.find(p => p.id === String(puppyId));
    if (puppy) {
        const display = document.getElementById('puppy-name-display');
        if (display) display.textContent = puppy.name;
    }
};

window.deleteCurrentPuppy = () => {
    if (confirm('¿Estás seguro de que quieres eliminar este perfil?')) {
        const urlParams = new URLSearchParams(window.location.search);
        const puppyId = urlParams.get('id');
        const puppies = JSON.parse(localStorage.getItem('puppies') || '[]');
        const filtered = puppies.filter(p => p.id !== puppyId);
        localStorage.setItem('puppies', JSON.stringify(filtered));
        window.location.href = 'index.html';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (!document.body.classList.contains('landing-page')) {
        injectNavigation();
    }
});
