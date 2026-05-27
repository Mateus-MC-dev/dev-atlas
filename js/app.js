/* ============================================================
   DevAtlas — SPA Router & App Controller
   ============================================================ */
(function () {
    'use strict';

    const app = document.getElementById('app');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Page registry
    const pages = window.DevAtlasPages = window.DevAtlasPages || {};

    // ---- Router ----
    function parseHash() {
        const hash = (location.hash || '#login').substring(1);
        const parts = hash.split('/');
        return { page: parts[0], param: parts.slice(1).join('/') };
    }

    function navigate(hash) {
        location.hash = hash;
    }

    function render() {
        const { page, param } = parseHash();

        // Hide navbar on login page
        if (page === 'login' || page === '') {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
        }

        // Update active nav link
        navLinks.forEach(link => {
            const linkPage = link.dataset.page;
            link.classList.toggle('active', linkPage === page || 
                (page === 'estado' && linkPage === 'mapa') ||
                (page === 'tecnologia' && linkPage === 'ranking'));
        });

        // Render page
        const pageModule = pages[page];
        if (pageModule && typeof pageModule.render === 'function') {
            app.innerHTML = '';
            const content = pageModule.render(param);
            if (typeof content === 'string') {
                app.innerHTML = content;
            }
            // Init page (bind events, etc.)
            if (typeof pageModule.init === 'function') {
                requestAnimationFrame(() => pageModule.init(param));
            }
        } else {
            // Default: go to login
            if (page !== 'login' && page !== '') {
                app.innerHTML = `<div class="page-content" style="text-align:center;padding-top:100px;">
                    <h1 style="color:var(--text-heading);margin-bottom:12px;">Pagina não encontrada</h1>
                    <p style="color:var(--text-secondary);">A página "${page}" não existe.</p>
                    <a href="#dashboard" class="btn-outline" style="margin-top:24px;display:inline-flex;">Voltar ao Dashboard</a>
                </div>`;
            }
        }

        // Scroll to top
        window.scrollTo(0, 0);
    }

    // ---- Event Listeners ----
    window.addEventListener('hashchange', render);
    window.addEventListener('DOMContentLoaded', () => {
        if (!location.hash) location.hash = '#login';
        render();
    });

    // Expose navigate globally
    window.DevAtlasNavigate = navigate;

    // ---- Utility: Animate number counter ----
    window.DevAtlasUtils = {
        animateCounters() {
            document.querySelectorAll('[data-count]').forEach(el => {
                const target = el.dataset.count;
                const isFloat = target.includes('.');
                const hasK = target.includes('k');
                const numTarget = parseFloat(target.replace(/[^0-9.]/g, ''));
                const suffix = target.replace(/[0-9.,]/g, '');
                const duration = 1200;
                const start = performance.now();

                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = numTarget * eased;

                    if (isFloat || hasK) {
                        el.textContent = current.toFixed(hasK ? 0 : current < 100 ? 3 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + suffix;
                    } else {
                        el.textContent = Math.floor(current).toLocaleString('pt-BR') + suffix;
                    }

                    if (progress < 1) requestAnimationFrame(update);
                }

                requestAnimationFrame(update);
            });
        },

        formatNumber(n) {
            return n.toLocaleString('pt-BR');
        },

        categoryClass(cat) {
            const map = {
                'Linguagem': 'linguagem',
                'Framework': 'framework',
                'Banco de dados': 'banco',
                'Cloud': 'cloud',
                'DevOps': 'devops',
                'Mobile': 'mobile',
            };
            return map[cat] || 'linguagem';
        }
    };

})();
