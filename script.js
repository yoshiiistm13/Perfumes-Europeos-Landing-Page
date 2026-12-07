// scripts.js - Lógica del Carrusel Corregida (Alineación y Dinámica)

document.addEventListener('DOMContentLoaded', () => {
    const carruselViewport = document.getElementById('carruselViewport');
    const carruselTrack = document.getElementById('carruselTrack');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const dotsContainer = document.getElementById('carruselDots');

    if (!carruselViewport || !carruselTrack || !btnPrev || !btnNext) {
        return;
    }

    let cards = Array.from(carruselTrack.querySelectorAll('.carrusel__container-item'));
    const trackStyles = window.getComputedStyle(carruselTrack);
    let gap = parseInt(trackStyles.getPropertyValue('gap'), 10) || 18;
    let currentPosition = 0;
    let scrollAmount = 0;
    let visibleCards = 1;
    let maxPage = 0;
    let touchStartX = 0;

    function ajustarVisorCarrusel() {
        const viewportWidth = carruselViewport.offsetWidth;
        gap = parseInt(window.getComputedStyle(carruselTrack).gap, 10) || 18;
        visibleCards = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1100 ? 2 : 3;

        const cardWidth = Math.floor((viewportWidth - (gap * (visibleCards - 1))) / visibleCards);

        cards.forEach((card) => {
            card.style.width = `${cardWidth}px`;
        });

        scrollAmount = cardWidth + gap;
        maxPage = Math.max(0, cards.length - visibleCards);

        currentPosition = 0;
        carruselTrack.style.transform = 'translateX(0px)';
        renderDots();
        actualizarBotones();
    }

    function moveNext() {
        const index = Math.min(getActiveIndex() + 1, maxPage);
        goToIndex(index);
    }

    function movePrev() {
        const index = Math.max(getActiveIndex() - 1, 0);
        goToIndex(index);
    }

    function goToIndex(index) {
        currentPosition = -(index * scrollAmount);
        carruselTrack.style.transform = `translateX(${currentPosition}px)`;
        actualizarBotones();
        updateDots(index);
    }

    function getActiveIndex() {
        if (scrollAmount === 0) return 0;
        return Math.round(Math.abs(currentPosition) / scrollAmount);
    }

    function actualizarBotones() {
        const activeIndex = getActiveIndex();
        btnPrev.disabled = activeIndex <= 0;
        btnNext.disabled = activeIndex >= maxPage;
    }

    function renderDots() {
        if (!dotsContainer) return;

        dotsContainer.innerHTML = '';
        for (let index = 0; index <= maxPage; index += 1) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carrusel__dot';
            dot.setAttribute('aria-label', `Ir al grupo ${index + 1}`);
            dot.addEventListener('click', () => goToIndex(index));
            dotsContainer.appendChild(dot);
        }
        updateDots(0);
    }

    function updateDots(index) {
        if (!dotsContainer) return;
        const dots = dotsContainer.querySelectorAll('.carrusel__dot');
        dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === index;
            dot.classList.toggle('is-active', isActive);
            dot.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
    }

    ajustarVisorCarrusel();
    window.addEventListener('resize', ajustarVisorCarrusel);
    btnNext.addEventListener('click', moveNext);
    btnPrev.addEventListener('click', movePrev);

    carruselViewport.addEventListener('touchstart', (event) => {
        touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    carruselViewport.addEventListener('touchend', (event) => {
        const distance = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(distance) < 40) return;
        if (distance < 0) moveNext();
        else movePrev();
    }, { passive: true });
});

//Maps Tiendas

const ubicacionesFranquicias = [
    {
        lat: 19.40907888688735,
        log: -99.16793591627022,
        tienda: "Insurgentes"
    },
]

