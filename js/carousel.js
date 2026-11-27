// Carrusel de proyectos: puntos indicadores y scroll hasta cada tarjeta

const GAP = 16; // 1em gap
const PADDING = 32; // 2em padding

const getContainer = () => document.querySelector('.project-cards-container');

export function initializeCarousel() {
    const projectCardsContainer = getContainer();
    const dotsContainer = document.getElementById('carouselDots');

    if (!projectCardsContainer || !dotsContainer) return;

    // Remove existing scroll listener to prevent duplicates
    projectCardsContainer.removeEventListener('scroll', updateActiveDot);

    const dotCount = projectCardsContainer.querySelectorAll('.project-card').length;

    dotsContainer.innerHTML = '';
    for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => scrollToProject(i));
        dotsContainer.appendChild(dot);
    }

    projectCardsContainer.addEventListener('scroll', updateActiveDot);
    projectCardsContainer.scrollLeft = 0;
    updateActiveDot();
}

function scrollToProject(index) {
    const projectCardsContainer = getContainer();
    if (!projectCardsContainer) return;

    const projectCards = projectCardsContainer.querySelectorAll('.project-card');
    if (index >= 0 && index < projectCards.length) {
        const targetCard = projectCards[index];
        const containerWidth = projectCardsContainer.clientWidth;
        const cardWidth = targetCard.offsetWidth;

        // Calculate scroll position to center the card
        const scrollPosition = (cardWidth + GAP) * index - (containerWidth - cardWidth) / 2 + PADDING;

        projectCardsContainer.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    }
}

function updateActiveDot() {
    const projectCardsContainer = getContainer();
    if (!projectCardsContainer) return;

    const projectCards = projectCardsContainer.querySelectorAll('.project-card');
    const dots = document.querySelectorAll('#carouselDots .carousel-dot');

    if (projectCards.length === 0 || dots.length === 0) return;

    const containerWidth = projectCardsContainer.clientWidth;
    const scrollLeft = projectCardsContainer.scrollLeft;
    const cardWidth = projectCards[0].offsetWidth;

    // Find which card is most visible in viewport
    let cardIndex = 0;
    let maxVisibility = 0;

    projectCards.forEach((card, index) => {
        const cardLeft = index * (cardWidth + GAP) + PADDING;
        const cardRight = cardLeft + cardWidth;
        const visibleLeft = Math.max(cardLeft, scrollLeft);
        const visibleRight = Math.min(cardRight, scrollLeft + containerWidth);
        const visibility = Math.max(0, visibleRight - visibleLeft) / cardWidth;

        if (visibility > maxVisibility) {
            maxVisibility = visibility;
            cardIndex = index;
        }
    });

    dots.forEach((dot, index) => dot.classList.toggle('active', index === cardIndex));
}
