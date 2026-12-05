// Navigation behaves as a professional single-page section transition.
const navLinks = document.querySelectorAll('.nav-link[data-section], .section-link[data-section]');
const sections = document.queryAll ? [] : document.querySelectorAll('.portfolio-section');

function showSection(sectionId, updateHistory = true) {
    const target = document.getElementById(sectionId);
    if (!target) return;

    sections.forEach(section => {
        section.classList.toggle('active-section', section.id === sectionId);
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === sectionId);
    });

    if (updateHistory) {
        history.replaceState(null, '', `#${sectionId}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        showSection(link.dataset.section);
    });
});

window.addEventListener('DOMContentLoaded', () => {
    const initialSection = location.hash ? location.hash.slice(1) : 'home';
    showSection(document.getElementById(initialSection) ? initialSection : 'home', false);
});

// Repository data
const repositories = [
    { name: 'crypto-cipher', description: 'Advanced CLI tool for encryption and decryption using Caesar Cipher algorithm.', language: 'Python', url: 'https://github.com/donfaruk19/crypto-cipher', stars: 12 },
    { name: 'PixelFlow', description: 'Image encryption tool using pixel manipulation. Advanced image processing techniques.', language: 'Python', url: 'https://github.com/donfaruk19/PixelFlow', stars: 8 },
    { name: 'dsn-bct-agent', description: 'Containerized LLM agent for Nigerian consumer market simulation.', language: 'Python', url: 'https://github.com/donfaruk19/dsn-bct-agent', stars: 5 },
    { name: 'passchecker', description: 'Password complexity checker with enhanced security features.', language: 'Python', url: 'https://github.com/donfaruk19/passchecker', stars: 7 },
    { name: 'G-eye', description: 'Threat map and security analysis tools. Visualization of security threats.', language: 'TypeScript', url: 'https://github.com/donfaruk19/G-eye', stars: 6 },
    { name: 'Smart_audiobook_converter', description: 'Transform book content into engaging audio format with reverse conversion.', language: 'Python', url: 'https://github.com/donfaruk19/Smart_audiobook_converter', stars: 10 },
    { name: 'basic_keylogger', description: 'Educational implementation of a basic keylogger for cybersecurity concepts.', language: 'Python', url: 'https://github.com/donfaruk19/basic_keylogger', stars: 4 },
    { name: 'regcs', description: 'Landing page for cybersecurity seminar registration with QR code verification.', language: 'HTML', url: 'https://github.com/donfaruk19/regcs', stars: 3 },
    { name: 'Exam_similation', description: 'Interactive exam simulation platform with tracking and analytics.', language: 'JavaScript', url: 'https://github.com/donfaruk19/Exam_similation', stars: 5 }
];

const filterButtons = document.querySelectorAll('.filter-btn');
const reposContainer = document.getElementById('reposContainer');

function renderRepositories(filter = 'all') {
    if (!reposContainer) return;
    reposContainer.innerHTML = '';
    const filtered = filter === 'all' ? repositories : repositories.filter(repo => repo.language === filter);

    filtered.forEach(repo => {
        const repoCard = document.createElement('article');
        repoCard.className = 'repo-card';
        repoCard.innerHTML = `<div class="repo-header"><a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="repo-name"><i class="fas fa-code-branch"></i> ${repo.name}</a>${repo.language ? `<span class="repo-language">${repo.language}</span>` : ''}</div><p class="repo-description">${repo.description}</p><div class="repo-footer"><div class="repo-stars"><i class="fas fa-star"></i> ${repo.stars}</div><a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="repo-link">View <i class="fas fa-external-link-alt"></i></a></div>`;
        reposContainer.appendChild(repoCard);
    });
}

filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    renderRepositories(button.getAttribute('data-filter'));
}));
renderRepositories();

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (navbar) navbar.style.backgroundColor = window.scrollY > 50 ? 'rgba(10, 10, 10, 0.98)' : 'rgba(10, 10, 10, 0.95)';
});
