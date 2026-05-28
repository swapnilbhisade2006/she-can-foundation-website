const themeToggle = document.querySelector('.theme.toggle');
const htmlBody = document.body;

const setTheme = (theme) => {
    if (theme === 'dark') {
        htmlBody.classList.add('dark-mode');
        themeToggle.setAttribute('aria-label', 'toggle light mode');
    } else {
        htmlBody.classList.remove('dark-mode');
        themeToggle.setAttribute('aria-label', 'toggle dark mode');
    }
    localStorage.setItem('sheCanTheme', theme);
};

const loadTheme = () => {
    const savedTheme = localStorage.getItem('sheCanTheme');
    if (savedTheme) {
        setTheme(savedTheme);
        return;
    }

    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(prefersDark ? 'dark' : 'light');
};

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = htmlBody.classList.contains('dark-mode');
        setTheme(isDark ? 'light' : 'dark');
    });
}

loadTheme();
