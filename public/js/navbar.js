'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const rutaActual = window.location.pathname === '/index' ? '/' : window.location.pathname;

    document.querySelectorAll('#custom-navbar .nav-link').forEach((enlace) => {
        const href = enlace.getAttribute('href');
        if (!href) return;

        const esDetalleCurso = (rutaActual === '/cursos' || rutaActual === '/detalles_cursos') && href === '/cursos';
        if (href === rutaActual || esDetalleCurso) {
            enlace.classList.add('active-page');
        }

        enlace.addEventListener('click', () => {
            const navbarCollapse = document.querySelector('#navbarContent');
            if (navbarCollapse && navbarCollapse.classList.contains('show') && typeof bootstrap !== 'undefined') {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });
});