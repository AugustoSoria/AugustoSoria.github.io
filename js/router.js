// Router de la SPA: muestra una sección (.section-content) según el hash de la URL

const router = {
    sections: null,
    navLinks: null,

    init() {
        this.sections = document.querySelectorAll('.section-content');
        this.navLinks = document.querySelectorAll('.navbar-ul a[href*="#"]');

        this.setupNavigation();
        this.handleBrowserNavigation();
        this.loadInitialSection();
    },

    setupNavigation() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                const sectionName = href.replace('#', '') || 'home';
                // Si es "inicio", no hacer nada (presentación siempre visible)
                if (sectionName === 'home' || sectionName === '') {
                    return;
                }

                this.navigateTo(sectionName);
            });
        });
    },

    navigateTo(sectionName) {
        this.showSection(sectionName);
        this.updateURL(sectionName);
    },

    showSection(sectionId) {
        let found = false;
        // El CSS usa este atributo para cambiar el layout según la sección (ej: #cv a ancho completo)
        document.body.dataset.section = sectionId;
        window.scrollTo(0, 0);

        this.sections.forEach(section => {
            if (section.dataset.section === sectionId) {
                section.classList.add('active');
                found = true;
            } else {
                section.classList.remove('active');
            }
        });

        // Fallback to about if section not found (ej: links viejos a #contact)
        if (!found && sectionId !== 'about') {
            this.showSection('about');
        }
    },

    updateURL(path) {
        const url = path === 'home' ? '/#' : `/#${path}`;
        history.pushState({ section: path }, '', url);
    },

    handleBrowserNavigation() {
        window.addEventListener('popstate', (e) => {
            const section = e.state?.section || 'home';
            this.showSection(section);
        });

        // Escuchar cambios de hash
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.replace('#', '') || 'about';
            this.showSection(hash);
        });
    },

    loadInitialSection() {
        const hash = window.location.hash.replace('#', '') || 'about';
        const section = hash === 'home' || hash === '' ? 'about' : hash;

        this.showSection(section);
    }
};

export default router
