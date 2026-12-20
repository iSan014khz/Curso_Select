// Revelado progresivo sobre scroll (cero dependencias externas, cero bloqueo del hero).
// Revela antes de entrar al viewport (120px de margen) y asegura que ningún bloque alto quede invisible.
(function () {
    const bloques = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!bloques.length) return;

    function revelarVisibles() {
        const limite = window.innerHeight + 120;
        bloques.forEach((el) => {
            if (el.classList.contains('is-visible')) return;
            if (el.getBoundingClientRect().top <= limite) {
                el.classList.add('is-visible');
            }
        });
    }

    if (!('IntersectionObserver' in window)) {
        bloques.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observador = new IntersectionObserver(
        (entradas) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) return;
                entrada.target.classList.add('is-visible');
                observador.unobserve(entrada.target);
            });
        },
        { rootMargin: '120px 0px 120px 0px', threshold: 0 }
    );

    bloques.forEach((el) => observador.observe(el));
    revelarVisibles();
    window.addEventListener('scroll', revelarVisibles, { passive: true });
})();
