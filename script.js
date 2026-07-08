/* ============================================
   Perfumería Islas Canarias - Script
   ============================================ */

const islands = {
    lapalma: {
        name: 'La Palma',
        fragrance: 'Estrella del Norte',
        theme: 'Bosques milenarios de pino canario y cielos estrellados en el Roque de los Muchachos. La isla verde donde la tierra besa el cosmos, donde el aroma de la resina se funde con la luz de las estrellas.',
        notes: [
            { tipo: 'Salida', valor: 'Eucalipto, brisa atlántica' },
            { tipo: 'Corazón', valor: 'Pino canario, jazmín estrella' },
            { tipo: 'Fondo', valor: 'Almizcle, maderas nobles, resina' },
        ],
        primary: '#2d5a27',
        accent: '#f0c040',
        bg: '#0d1f0d',
        glow: 'rgba(45, 90, 39, 0.2)',
        cardBorder: 'rgba(45, 90, 39, 0.3)',
        text: '#f0f0f0',
    },
    elhierro: {
        name: 'El Hierro',
        fragrance: 'Iron Coast',
        theme: 'Costa salvaje bañada por el Atlántico, donde el hierro de la tierra se encuentra con el poder del mar. La isla más sostenible del mundo, un refugio de naturaleza pura donde el océano esculpe acantilados de leyenda.',
        notes: [
            { tipo: 'Salida', valor: 'Salitre, cítricos marinos' },
            { tipo: 'Corazón', valor: 'Higuera, lavanda volcánica' },
            { tipo: 'Fondo', valor: 'Piedra negra, cuero, ámbar' },
        ],
        primary: '#0a4c6b',
        accent: '#40e0d0',
        bg: '#061a26',
        glow: 'rgba(10, 76, 107, 0.2)',
        cardBorder: 'rgba(64, 224, 208, 0.3)',
        text: '#f0f0f0',
    },
    lagomera: {
        name: 'La Gomera',
        fragrance: 'Silbo',
        theme: 'Laurisilva milenaria envuelta en niebla mágica en el Parque Nacional de Garajonay. El lenguaje silbado que cruza los barrancos como un secreto ancestral. Un bosque de cuento donde el tiempo se detiene entre laureles y musgo.',
        notes: [
            { tipo: 'Salida', valor: 'Helecho, rocío, niebla' },
            { tipo: 'Corazón', valor: 'Laurel real, musgo, violeta' },
            { tipo: 'Fondo', valor: 'Madera húmeda, sándalo, resina' },
        ],
        primary: '#4a6b3a',
        accent: '#c4a882',
        bg: '#1a2215',
        glow: 'rgba(74, 107, 58, 0.2)',
        cardBorder: 'rgba(196, 168, 130, 0.3)',
        text: '#f0f0f0',
    },
    tenerife: {
        name: 'Tenerife',
        fragrance: 'Noches del Teide',
        theme: 'El imponente Teide se alza bajo un manto de estrellas. La montaña sagrada de los guanches, vigía eterna del archipiélago. Una noche mágica donde el volcán exhala calor y el cielo regala constelaciones infinitas.',
        notes: [
            { tipo: 'Salida', valor: 'Piedra volcánica, hierbas de cumbre' },
            { tipo: 'Corazón', valor: 'Retama del Teide, lavanda, miel' },
            { tipo: 'Fondo', valor: 'Almizcle caliente, cuero, humo' },
        ],
        primary: '#8b4513',
        accent: '#ff7f2a',
        bg: '#1a0f05',
        glow: 'rgba(139, 69, 19, 0.2)',
        cardBorder: 'rgba(255, 127, 42, 0.3)',
        text: '#f0f0f0',
    },
    grancanaria: {
        name: 'Gran Canaria',
        fragrance: 'Maspalomas',
        theme: 'Dunas doradas que se funden con el océano Atlántico. El sol eterno baña la isla continente, donde la vibrante energía de la vida se encuentra con la serenidad del desierto junto al mar.',
        notes: [
            { tipo: 'Salida', valor: 'Azahar, brisa salada' },
            { tipo: 'Corazón', valor: 'Arena cálida, jazmín, dátil' },
            { tipo: 'Fondo', valor: 'Ámbar, vainilla, almizcle' },
        ],
        primary: '#d4a843',
        accent: '#4a90d9',
        bg: '#1a1508',
        glow: 'rgba(212, 168, 67, 0.15)',
        cardBorder: 'rgba(74, 144, 217, 0.3)',
        text: '#f0f0f0',
    },
    fuerteventura: {
        name: 'Fuerteventura',
        fragrance: 'Dunas Infinitas',
        theme: 'El viento alisio esculpe playas que se pierden en el horizonte. La libertad absoluta entre el desierto y el mar, donde el alma se expande como las dunas infinitas del Parque Natural de Corralejo.',
        notes: [
            { tipo: 'Salida', valor: 'Aloe vera, sal marina, viento' },
            { tipo: 'Corazón', valor: 'Higo picón, tabaiba, brisa' },
            { tipo: 'Fondo', valor: 'Madera flotante, ámbar gris, almizcle' },
        ],
        primary: '#1a3a5c',
        accent: '#f5deb3',
        bg: '#0d1a26',
        glow: 'rgba(26, 58, 92, 0.2)',
        cardBorder: 'rgba(245, 222, 179, 0.2)',
        text: '#f0f0f0',
    },
    lanzarote: {
        name: 'Lanzarote',
        fragrance: 'Atardecer de Famara',
        theme: 'El sol se funde con el Atlántico tras las majestuosas montañas de Famara. La isla de fuego y arte, donde César Manrique eternizó la belleza volcánica y el atardecer pinta el cielo de magia cada tarde.',
        notes: [
            { tipo: 'Salida', valor: 'Sal, brisa atlántica, cardón' },
            { tipo: 'Corazón', valor: 'Tuno, lava, miel de palma' },
            { tipo: 'Fondo', valor: 'Madera carbonizada, cuero, resina' },
        ],
        primary: '#2c2c2c',
        accent: '#cc3300',
        bg: '#0a0a0a',
        glow: 'rgba(204, 51, 0, 0.15)',
        cardBorder: 'rgba(204, 51, 0, 0.3)',
        text: '#f0f0f0',
    },
};

function applyTheme(islaId) {
    const theme = islands[islaId];
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--bg', theme.bg);
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--glow-color', theme.glow);
    root.style.setProperty('--card-border', theme.cardBorder);
    root.style.setProperty('--text', theme.text);

    const heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
        heroBg.style.background = `
            radial-gradient(ellipse at 20% 50%, ${theme.glow} 0%, transparent 60%),
            radial-gradient(ellipse at 80% 50%, rgba(0,0,0,0.3) 0%, transparent 50%),
            ${theme.bg}
        `;
    }

    document.querySelectorAll('.mapa__isla.active').forEach(el => el.classList.remove('active'));
    const activeIsla = document.querySelector(`.mapa__isla[data-isla="${islaId}"]`);
    if (activeIsla) activeIsla.classList.add('active');

    document.querySelectorAll('.fragancia-card.highlighted').forEach(el => el.classList.remove('highlighted'));
    const activeCard = document.querySelector(`.fragancia-card[data-isla="${islaId}"]`);
    if (activeCard) activeCard.classList.add('highlighted');
}

function resetTheme() {
    const root = document.documentElement;
    root.style.setProperty('--primary', '#1a1a2e');
    root.style.setProperty('--bg', '#0f0f1a');
    root.style.setProperty('--accent', '#e94560');
    root.style.setProperty('--glow-color', 'rgba(233, 69, 96, 0.15)');
    root.style.setProperty('--card-border', 'rgba(255,255,255,0.1)');
    root.style.setProperty('--text', '#f0f0f0');

    const heroBg = document.querySelector('.hero__bg');
    if (heroBg) {
        heroBg.style.background = '';
    }

    document.querySelectorAll('.mapa__isla.active').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.fragancia-card.highlighted').forEach(el => el.classList.remove('highlighted'));
}

// ---- Modal ----

const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBar = document.getElementById('modalBar');
const modalIsla = document.getElementById('modalIsla');
const modalNombre = document.getElementById('modalNombre');
const modalTema = document.getElementById('modalTema');
const modalNotas = document.getElementById('modalNotas');

function openModal(islaId) {
    const data = islands[islaId];
    if (!data) return;

    modalBar.style.background = data.primary;
    modalIsla.textContent = data.name;
    modalNombre.textContent = data.fragrance;
    modalTema.textContent = data.theme;

    modalNotas.innerHTML = '';
    data.notes.forEach(n => {
        const div = document.createElement('div');
        div.className = 'nota';
        div.innerHTML = `<span class="nota__tipo">${n.tipo}</span><span class="nota__valor">${n.valor}</span>`;
        modalNotas.appendChild(div);
    });

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', function (e) {
    if (e.target === this) closeModal();
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
});

// ---- Map clicks open modal ----

document.querySelectorAll('.mapa__isla').forEach(el => {
    el.addEventListener('click', function () {
        const islaId = this.dataset.isla;
        applyTheme(islaId);
        openModal(islaId);
    });
});

document.querySelectorAll('.fragancia-card').forEach(el => {
    el.addEventListener('click', function () {
        const islaId = this.dataset.isla;
        applyTheme(islaId);
    });
});

// Smooth scroll for nav links
document.querySelectorAll('.header__link, .hero__cta').forEach(el => {
    el.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// Intersection Observer for card animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.fragancia-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(card);
});

// Form handler
document.querySelector('.contacto-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.contacto-form__btn');
    const originalText = btn.textContent;
    btn.textContent = 'Enviado ✓';
    btn.style.borderColor = '#40e0d0';
    btn.style.color = '#40e0d0';
    setTimeout(() => {
        this.reset();
        btn.textContent = originalText;
        btn.style.borderColor = '';
        btn.style.color = '';
    }, 3000);
});
