'use strict';

const CLAVE_A11Y = 'gestruni_accesibilidad';

function obtenerPreferenciasA11y() {
    try {
        return JSON.parse(localStorage.getItem(CLAVE_A11Y) || '{}');
    } catch {
        return {};
    }
}

function guardarPreferenciasA11y(prefs) {
    localStorage.setItem(CLAVE_A11Y, JSON.stringify(prefs));
}

function aplicarPreferenciasA11y(prefs) {
    const tema = prefs.tema || 'light';
    const escala = prefs.escala || '1';
    const lectura = Boolean(prefs.lectura);

    if (tema === 'light') {
        document.documentElement.removeAttribute('data-theme');
    } else {
        document.documentElement.setAttribute('data-theme', tema);
    }

    document.documentElement.style.fontSize = `${parseFloat(escala) * 100}%`;
    document.body.classList.toggle('reading-mode', lectura);
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#form-accesibilidad-modal');
    const selectTema = document.querySelector('#a11y-tema');
    const selectEscala = document.querySelector('#a11y-escala');
    const checkLectura = document.querySelector('#a11y-lectura');
    const btnRestablecer = document.querySelector('#a11y-restablecer');
    const avisoEstado = document.querySelector('#a11y-estado');

    const prefsActuales = obtenerPreferenciasA11y();
    aplicarPreferenciasA11y(prefsActuales);

    if (selectTema) selectTema.value = prefsActuales.tema || 'light';
    if (selectEscala) selectEscala.value = prefsActuales.escala || '1';
    if (checkLectura) checkLectura.checked = Boolean(prefsActuales.lectura);

    function actualizarDesdeControles() {
        const nuevasPrefs = {
            tema: selectTema ? selectTema.value : 'light',
            escala: selectEscala ? selectEscala.value : '1',
            lectura: checkLectura ? checkLectura.checked : false
        };

        guardarPreferenciasA11y(nuevasPrefs);
        aplicarPreferenciasA11y(nuevasPrefs);

        if (avisoEstado) {
            avisoEstado.classList.remove('d-none');
        }
    }

    if (form) {
        form.addEventListener('submit', (e) => e.preventDefault());
    }

    if (selectTema) selectTema.addEventListener('change', actualizarDesdeControles);
    if (selectEscala) selectEscala.addEventListener('change', actualizarDesdeControles);
    if (checkLectura) checkLectura.addEventListener('change', actualizarDesdeControles);

    if (btnRestablecer) {
        btnRestablecer.addEventListener('click', () => {
            const porDefecto = { tema: 'light', escala: '1', lectura: false };
            guardarPreferenciasA11y(porDefecto);
            aplicarPreferenciasA11y(porDefecto);

            if (selectTema) selectTema.value = 'light';
            if (selectEscala) selectEscala.value = '1';
            if (checkLectura) checkLectura.checked = false;
            if (avisoEstado) avisoEstado.classList.remove('d-none');
        });
    }
});