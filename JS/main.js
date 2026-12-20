// Interacciones esenciales de Reto EXANI 2027 (sin dependencias externas):
// 1. Menú móvil nativo con Escape, foco y bloqueo de scroll
// 2. Preservación de atribución (?ref=tt, ?ref=kit-pdf, etc.) en enlaces de WhatsApp
// 3. Mini Reto EXANI-II interactivo de 3 reactivos con explicación inmediata
// 4. Lightbox nativo (<dialog>) para ampliar Horario y Resultados
// 5. Diálogo nativo de compartir (WhatsApp, copiar con desenfoque suave, Web Share)
(function () {
    const raiz = document.documentElement;

    // ----------------------------------------------------------------------
    // 1. Menú móvil
    // ----------------------------------------------------------------------
    const burger = document.getElementById('burger');
    const menu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('overlay');
    const escritorio = window.matchMedia('(min-width: 960px)');

    function setMenu(abierto) {
        if (!burger || !menu || !overlay) return;
        menu.toggleAttribute('data-open', abierto);
        overlay.toggleAttribute('data-open', abierto);
        raiz.classList.toggle('is-locked', abierto);
        burger.setAttribute('aria-expanded', String(abierto));
    }

    const estaAbierto = () => Boolean(menu && menu.hasAttribute('data-open'));

    if (burger && menu && overlay) {
        burger.addEventListener('click', () => setMenu(!estaAbierto()));
        overlay.addEventListener('click', () => setMenu(false));
        menu.addEventListener('click', (e) => {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && estaAbierto()) {
                setMenu(false);
                burger.focus();
            }
        });
        menu.addEventListener('focusout', (e) => {
            const destino = e.relatedTarget;
            if (estaAbierto() && destino && !menu.contains(destino) && destino !== burger) {
                setMenu(false);
            }
        });
        const alCambiarAncho = (e) => { if (e.matches) setMenu(false); };
        if (escritorio.addEventListener) escritorio.addEventListener('change', alCambiarAncho);
        else escritorio.addListener(alCambiarAncho);
    }

    // ----------------------------------------------------------------------
    // 2. Atribución automática (?ref=tt, ?ref=kit-pdf, etc.) en links de WhatsApp
    // ----------------------------------------------------------------------
    const params = new URLSearchParams(window.location.search);
    const ref = (params.get('ref') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24);
    if (ref) {
        document.querySelectorAll('[data-wa-link]').forEach((enlace) => {
            try {
                const url = new URL(enlace.href);
                const actual = url.searchParams.get('text') || 'Hola, me interesa el Curso Intensivo BUAP 2027.';
                if (!actual.includes(`[${ref}]`)) {
                    url.searchParams.set('text', `${actual} [ref:${ref}]`);
                    enlace.href = url.toString();
                }
            } catch (_) { /* mantiene href original */ }
        });
    }

    // ----------------------------------------------------------------------
    // 3. Mini Reto EXANI-II interactivo (3 reactivos)
    // ----------------------------------------------------------------------
    const REACTIVOS = [
        {
            tema: 'Pensamiento Matemático',
            pregunta: 'Si 3x − 7 = 2x + 5, ¿cuál es el valor de 2x − 1?',
            opciones: ['12', '23', '25', '11'],
            correcta: 1,
            explicacion: 'Al despejar: 3x − 2x = 5 + 7, así que x = 12. Trampa clásica: no te piden x, te piden 2(12) − 1 = 23.',
        },
        {
            tema: 'Redacción Indirecta',
            pregunta: 'Elige la oración con uso correcto de “sino / si no”.',
            opciones: [
                'No entrarás al examen, sino llevas tu identificación.',
                'No es un gasto, si no una inversión para tu carrera.',
                'Si no repasas diario, el tiempo del examen te ganará.',
                'Estudia temprano, sino perderás el ritmo.',
            ],
            correcta: 2,
            explicacion: '“Si no” (separado) introduce condición (“en caso de que no”); “sino” (junto) contrasta dos ideas.',
        },
        {
            tema: 'Comprensión Lectora',
            pregunta: 'En un artículo científico, ¿qué función cumple el apartado de “Metodología”?',
            opciones: [
                'Resumir la opinión personal de los autores sobre el tema.',
                'Detallar cómo se recolectaron y analizaron los datos para que pueda replicarse.',
                'Enumerar todas las referencias bibliográficas citadas.',
                'Presentar las conclusiones finales antes de los resultados.',
            ],
            correcta: 1,
            explicacion: 'La metodología describe diseño, muestra e instrumentos para garantizar rigor y reproducibilidad.',
        },
    ];

    const quizSubject = document.getElementById('quizSubject');
    const quizStep = document.getElementById('quizStep');
    const quizBar = document.getElementById('quizBar');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizFeedback = document.getElementById('quizFeedback');
    const quizFeedbackTitle = document.getElementById('quizFeedbackTitle');
    const quizFeedbackText = document.getElementById('quizFeedbackText');
    const quizNext = document.getElementById('quizNext');
    const quizQuestionView = document.getElementById('quizQuestionView');
    const quizResultView = document.getElementById('quizResultView');
    const quizScore = document.getElementById('quizScore');
    const quizResultTitle = document.getElementById('quizResultTitle');
    const quizResultText = document.getElementById('quizResultText');
    const quizRestart = document.getElementById('quizRestart');

    if (quizOptions && quizNext && quizRestart) {
        const LETRAS = ['A', 'B', 'C', 'D'];
        let indice = 0;
        let aciertos = 0;
        let respondido = false;

        function pintarReactivo() {
            const r = REACTIVOS[indice];
            respondido = false;
            quizSubject.textContent = r.tema;
            quizStep.textContent = `Reactivo ${indice + 1} de ${REACTIVOS.length}`;
            quizBar.style.width = `${((indice + 1) / REACTIVOS.length) * 100}%`;
            quizQuestion.textContent = r.pregunta;
            quizFeedback.hidden = true;
            quizNext.firstChild.textContent =
                indice === REACTIVOS.length - 1 ? 'Ver mi resultado ' : 'Siguiente reactivo ';

            quizOptions.innerHTML = '';
            r.opciones.forEach((texto, i) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'quiz__option';
                btn.dataset.idx = String(i);
                btn.innerHTML = `<span class="quiz__letter">${LETRAS[i]}</span><span></span>`;
                btn.lastElementChild.textContent = texto;
                quizOptions.appendChild(btn);
            });
        }

        quizOptions.addEventListener('click', (e) => {
            const btn = e.target.closest('.quiz__option');
            if (!btn || respondido) return;
            respondido = true;

            const elegido = Number(btn.dataset.idx);
            const r = REACTIVOS[indice];
            const botones = quizOptions.querySelectorAll('.quiz__option');

            botones.forEach((b, i) => {
                b.disabled = true;
                if (i === r.correcta) b.classList.add('is-correct');
                else if (i === elegido) b.classList.add('is-wrong');
            });

            if (elegido === r.correcta) {
                aciertos += 1;
                quizFeedbackTitle.textContent = 'Correcto';
                quizFeedbackTitle.className = 'quiz__feedback-title is-ok';
            } else {
                quizFeedbackTitle.textContent = `Respuesta correcta: ${LETRAS[r.correcta]}`;
                quizFeedbackTitle.className = 'quiz__feedback-title is-err';
            }
            quizFeedbackText.textContent = r.explicacion;
            quizFeedback.hidden = false;
        });

        quizNext.addEventListener('click', () => {
            if (indice < REACTIVOS.length - 1) {
                indice += 1;
                pintarReactivo();
                return;
            }
            quizQuestionView.hidden = true;
            quizResultView.hidden = false;
            quizSubject.textContent = 'Resultado final';
            quizStep.textContent = 'Completado';
            quizScore.textContent = `${aciertos} / ${REACTIVOS.length}`;
            if (aciertos === 3) {
                quizResultTitle.textContent = '¡3 de 3! Vas con ventaja';
                quizResultText.textContent = 'Tienes buena base. Con 560 horas en vivo y las 100 guías EXANI puedes asegurar un puntaje competitivo en tu facultad.';
            } else if (aciertos === 2) {
                quizResultTitle.textContent = 'Buen ritmo, faltan pulir trampas';
                quizResultText.textContent = 'Descarga el Kit PDF gratuito y únete a los repasos en vivo para dominar los reactivos donde la mayoría se equivoca.';
            } else {
                quizResultTitle.textContent = 'Hoy es el mejor día para empezar';
                quizResultText.textContent = 'Por eso entrenamos todos los días de 7 a 11 pm desde cero. Descarga el Kit PDF gratis y revisa el horario del curso.';
            }
        });

        quizRestart.addEventListener('click', () => {
            indice = 0;
            aciertos = 0;
            quizResultView.hidden = true;
            quizQuestionView.hidden = false;
            pintarReactivo();
        });

        pintarReactivo();
    }

    // ----------------------------------------------------------------------
    // 4. Lightbox nativo (<dialog>) para Horario y Resultados
    // ----------------------------------------------------------------------
    const lightbox = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    if (lightbox && lightboxImg && typeof lightbox.showModal === 'function') {
        document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
            trigger.addEventListener('click', () => {
                lightboxImg.src = trigger.getAttribute('data-lightbox-src') || '';
                lightboxImg.alt = trigger.getAttribute('data-lightbox-alt') || '';
                lightbox.showModal();
                raiz.classList.add('is-locked');
            });
        });

        lightboxClose.addEventListener('click', () => lightbox.close());
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) lightbox.close();
        });
        lightbox.addEventListener('close', () => raiz.classList.remove('is-locked'));
    }

    // ----------------------------------------------------------------------
    // 5. Diálogo de compartir
    // ----------------------------------------------------------------------
    const shareModal = document.getElementById('shareModal');
    const shareOpen = document.getElementById('shareOpen');
    let temporizadorCopiado;

    function compartirWhatsApp() {
        const mensaje = 'Checa este curso intensivo para el examen BUAP 2027 (560 horas en vivo, $500 pago único) y el Kit PDF gratis: ';
        window.open(`https://wa.me/?text=${encodeURIComponent(mensaje + window.location.href)}`, '_blank', 'noopener,noreferrer');
    }

    function cambiarTextoSuave(el, texto) {
        el.classList.add('is-swapping');
        setTimeout(() => {
            el.textContent = texto;
            el.classList.remove('is-swapping');
        }, 110);
    }

    function confirmarCopiado() {
        const etiqueta = document.querySelector('[data-copy-label]');
        const aviso = document.getElementById('copyStatus');
        if (!etiqueta) return;
        if (!etiqueta.dataset.original) etiqueta.dataset.original = etiqueta.textContent;
        if (aviso) aviso.textContent = 'Enlace copiado al portapapeles';
        cambiarTextoSuave(etiqueta, '¡Enlace copiado!');
        clearTimeout(temporizadorCopiado);
        temporizadorCopiado = setTimeout(() => cambiarTextoSuave(etiqueta, etiqueta.dataset.original), 2000);
    }

    function copiarEnlace() {
        const url = window.location.href;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(confirmarCopiado, () => copiarRespaldo(url));
        } else {
            copiarRespaldo(url);
        }
    }

    function copiarRespaldo(url) {
        const campo = document.createElement('textarea');
        campo.value = url;
        campo.setAttribute('readonly', '');
        campo.style.position = 'fixed';
        campo.style.opacity = '0';
        document.body.appendChild(campo);
        campo.select();
        try {
            if (document.execCommand('copy')) confirmarCopiado();
        } catch (_) { /* ignorar */ }
        document.body.removeChild(campo);
    }

    if (shareOpen && shareModal) {
        const btnNativo = shareModal.querySelector('[data-share="native"]');
        if (btnNativo && !navigator.share) btnNativo.hidden = true;

        shareOpen.addEventListener('click', () => {
            if (typeof shareModal.showModal !== 'function') return compartirWhatsApp();
            shareModal.showModal();
            raiz.classList.add('is-locked');
        });

        shareModal.addEventListener('close', () => raiz.classList.remove('is-locked'));
        shareModal.addEventListener('click', (e) => {
            if (e.target === shareModal) return shareModal.close();
            const accion = e.target.closest('[data-share]')?.dataset.share;
            if (accion === 'close') shareModal.close();
            else if (accion === 'whatsapp') compartirWhatsApp();
            else if (accion === 'copy') copiarEnlace();
            else if (accion === 'native' && navigator.share) {
                navigator.share({
                    title: 'Reto EXANI 2027 · Curso Intensivo BUAP 2027',
                    text: '560 horas en vivo, $500 pago único y Kit PDF gratuito para admisión BUAP 2027.',
                    url: window.location.href,
                }).catch(() => { /* cancelado por usuario */ });
            }
        });
    }
})();
