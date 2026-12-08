// Carrusel de proyectos: puntos indicadores y scroll hasta cada posición.
// Hay un punto por cada posición de scroll distinta, no por tarjeta: si entran casi todas,
// centrar las últimas lleva al mismo tope del scroll, y esos puntos serían duplicados.
// Si entran todas (una sola posición), los puntos se ocultan.

const MIN_STEP = 2; // px: posiciones más cercanas que esto cuentan como la misma

let container = null;
let dotsContainer = null;
let positions = [];

export function initializeCarousel() {
    container = document.querySelector('.project-cards-container');
    dotsContainer = document.getElementById('carouselDots');
    if (!container || !dotsContainer) return;

    container.addEventListener('scroll', updateActiveDot, { passive: true });
    // Recalcular si cambia el ancho (resize, mobile) o si se vuelven a renderizar las tarjetas (idioma)
    new ResizeObserver(buildDots).observe(container);
    new MutationObserver(buildDots).observe(container, { childList: true });

    buildDots();
}

// Posición de scroll que centra cada tarjeta (como hace scroll-snap-align: center),
// limitada al rango real del scroll y sin repetidas
function getScrollPositions() {
    const maxScroll = container.scrollWidth - container.clientWidth;
    const containerLeft = container.getBoundingClientRect().left + container.clientLeft;
    const result = [];

    container.querySelectorAll('.project-card').forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardLeft = rect.left - containerLeft + container.scrollLeft;
        const centered = cardLeft + rect.width / 2 - container.clientWidth / 2;
        const position = Math.min(Math.max(centered, 0), maxScroll);
        if (!result.length || position - result[result.length - 1] >= MIN_STEP) result.push(position);
    });

    return result;
}

function buildDots() {
    positions = getScrollPositions();

    dotsContainer.innerHTML = '';
    dotsContainer.hidden = positions.length < 2;
    if (dotsContainer.hidden) return;

    positions.forEach(position => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        dot.addEventListener('click', () => container.scrollTo({ left: position, behavior: 'smooth' }));
        dotsContainer.appendChild(dot);
    });

    updateActiveDot();
}

// Activo: el punto cuya posición está más cerca del scroll actual
function updateActiveDot() {
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    if (!dots.length) return;

    let active = 0;
    positions.forEach((position, i) => {
        if (Math.abs(position - container.scrollLeft) < Math.abs(positions[active] - container.scrollLeft)) active = i;
    });

    dots.forEach((dot, i) => dot.classList.toggle('active', i === active));
}
