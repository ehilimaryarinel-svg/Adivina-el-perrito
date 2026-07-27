/* ============================================
   Luna & Max — Selector de Cachorritos
   Genera cachorritos SVG, maneja el slider
   y la selección de género (lazo rosa/azul).
============================================ */

(function () {
  'use strict';

  const STORAGE_KEY = 'lunaMaxPuppyStates';
  const MIN_PUPPIES = 1;
  const MAX_PUPPIES = 12;

  const slider = document.getElementById('puppySlider');
  const countDisplay = document.getElementById('puppyCountDisplay');
  const grid = document.getElementById('puppyGrid');

  // Paletas de pelaje (degradados suaves) — se asignan por índice para variedad
  const FUR_PALETTES = [
    { top: '#F5E3C6', bottom: '#E6C99A', muzzle: '#FBF1DD', ear: '#D9A96C' }, // crema
    { top: '#E9C79A', bottom: '#C98F55', muzzle: '#F3DDBB', ear: '#B5763F' }, // beige
    { top: '#A9714B', bottom: '#7C4F32', muzzle: '#C99368', ear: '#5E3A22' }  // chocolate
  ];

  const COLOR_HEMBRA = '#B7E3F7'; // azul cielo pastel — NIÑA
  const COLOR_MACHO = '#FFC7DE';  // rosa pastel — NIÑO

  /** Recupera el estado guardado de los cachorritos desde localStorage */
  function loadStates() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  /** Guarda el estado actual de los cachorritos */
  function saveStates(states) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(states));
    } catch (e) {
      /* localStorage no disponible: continuamos solo en memoria */
    }
  }

  let puppyStates = loadStates();

  /** Determina el sexo por defecto de un cachorrito nuevo (alterna para variedad visual) */
  function defaultSex(index) {
    return index % 2 === 0 ? 'hembra' : 'macho';
  }

  /** Devuelve el color de lazo correspondiente a un sexo */
  function bowColorFor(sex) {
    return sex === 'hembra' ? COLOR_HEMBRA : COLOR_MACHO;
  }

  /**
   * Construye el SVG detallado de una cabeza de cachorrito tipo labrador.
   * Incluye orejas caídas, hocico, ojos, mejillas y un lazo de género.
   */
  function buildPuppySVG(index, sex) {
    const palette = FUR_PALETTES[index % FUR_PALETTES.length];
    const gradId = `furGrad${index}`;
    const bowColor = bowColorFor(sex);

    return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cachorrito ${index + 1}">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${palette.top}" />
            <stop offset="100%" stop-color="${palette.bottom}" />
          </linearGradient>
        </defs>

        <!-- Oreja izquierda -->
        <path d="M 34 46 C 20 48 14 68 24 84 C 31 94 44 90 45 76 C 46 62 44 48 34 46 Z"
              fill="${palette.ear}" />
        <!-- Oreja derecha -->
        <path d="M 86 46 C 100 48 106 68 96 84 C 89 94 76 90 75 76 C 74 62 76 48 86 46 Z"
              fill="${palette.ear}" />

        <!-- Cabeza -->
        <ellipse cx="60" cy="62" rx="34" ry="30" fill="url(#${gradId})" />

        <!-- Mejillas -->
        <ellipse cx="38" cy="72" rx="7" ry="5" fill="#FFC7DE" opacity="0.5" />
        <ellipse cx="82" cy="72" rx="7" ry="5" fill="#FFC7DE" opacity="0.5" />

        <!-- Hocico -->
        <ellipse cx="60" cy="78" rx="18" ry="13" fill="${palette.muzzle}" />

        <!-- Nariz -->
        <path d="M 54 70 Q 60 65 66 70 Q 66 76 60 77 Q 54 76 54 70 Z" fill="#5C3A28" />

        <!-- Boca -->
        <path d="M 60 77 L 60 81 M 60 81 Q 54 86 50 82 M 60 81 Q 66 86 70 82"
              stroke="#5C3A28" stroke-width="1.6" fill="none" stroke-linecap="round" />

        <!-- Ojos -->
        <circle cx="46" cy="58" r="4.6" fill="#4A2E1E" />
        <circle cx="74" cy="58" r="4.6" fill="#4A2E1E" />
        <circle cx="47.6" cy="56.2" r="1.3" fill="#FFFFFF" />
        <circle cx="75.6" cy="56.2" r="1.3" fill="#FFFFFF" />

        <!-- Cejas suaves -->
        <path d="M 40 51 Q 46 48 52 51" stroke="${palette.bottom}" stroke-width="2" fill="none" stroke-linecap="round" />
        <path d="M 68 51 Q 74 48 80 51" stroke="${palette.bottom}" stroke-width="2" fill="none" stroke-linecap="round" />

        <!-- Lazo (se actualiza al tocar) -->
        <g class="puppy__bow" data-bow-index="${index}" transform="translate(60,30)">
          <path d="M -16 0 C -16 -8 -4 -8 0 0 C -4 8 -16 8 -16 0 Z" fill="${bowColor}" />
          <path d="M 16 0 C 16 -8 4 -8 0 0 C 4 8 16 8 16 0 Z" fill="${bowColor}" />
          <rect x="-4" y="-4" width="8" height="8" rx="2" fill="${bowColor}" stroke="#FFFFFF" stroke-width="1" />
        </g>
      </svg>
    `;
  }

  /** Crea el elemento DOM completo de un cachorrito (svg + número) */
  function createPuppyElement(index) {
    if (!(index in puppyStates)) {
      puppyStates[index] = defaultSex(index);
    }
    const sex = puppyStates[index];

    const wrapper = document.createElement('div');
    wrapper.className = 'puppy';
    wrapper.setAttribute('tabindex', '0');
    wrapper.setAttribute('role', 'button');
    wrapper.setAttribute('data-index', String(index));
    wrapper.setAttribute('aria-label', `Cachorrito ${index + 1}, actualmente ${sex}. Toca para cambiar.`);

    wrapper.innerHTML = `
      <div class="puppy__svg-wrap">${buildPuppySVG(index, sex)}</div>
      <span class="puppy__number">#${index + 1}</span>
    `;

    const toggle = () => togglePuppySex(index, wrapper);
    wrapper.addEventListener('click', toggle);
    wrapper.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });

    return wrapper;
  }

  /** Alterna el género (y color de lazo) de un cachorrito y persiste el estado */
  function togglePuppySex(index, wrapperEl) {
    const current = puppyStates[index] || defaultSex(index);
    const next = current === 'hembra' ? 'macho' : 'hembra';
    puppyStates[index] = next;
    saveStates(puppyStates);

    const bowGroup = wrapperEl.querySelector(`[data-bow-index="${index}"]`);
    if (bowGroup) {
      const newColor = bowColorFor(next);
      bowGroup.querySelectorAll('path, rect').forEach((el) => {
        el.setAttribute('fill', newColor);
      });
      bowGroup.classList.remove('puppy__bow-tap');
      // Forzar reflow para reiniciar la animación
      void bowGroup.offsetWidth;
      bowGroup.classList.add('puppy__bow-tap');
    }

    wrapperEl.setAttribute('aria-label', `Cachorrito ${index + 1}, actualmente ${next}. Toca para cambiar.`);
  }

  /** Redibuja la camada completa según el número deseado, con animación de entrada/salida */
  function renderLitter(count) {
    const currentCards = Array.from(grid.children);
    const currentCount = currentCards.length;

    if (count < currentCount) {
      // Quitar cachorritos sobrantes con animación de salida
      const toRemove = currentCards.slice(count);
      toRemove.forEach((card) => {
        card.classList.add('removing');
        card.addEventListener('animationend', () => card.remove(), { once: true });
      });
    } else if (count > currentCount) {
      // Agregar cachorritos nuevos con animación de entrada
      for (let i = currentCount; i < count; i++) {
        grid.appendChild(createPuppyElement(i));
      }
    }
  }

  /** Actualiza el número grande arriba del slider, con un pequeño "bump" */
  function updateCountDisplay(value) {
    countDisplay.textContent = value;
    countDisplay.classList.remove('bump');
    void countDisplay.offsetWidth;
    countDisplay.classList.add('bump');
  }

  function handleSliderInput(e) {
    let value = parseInt(e.target.value, 10);
    value = Math.min(MAX_PUPPIES, Math.max(MIN_PUPPIES, value));
    updateCountDisplay(value);
    renderLitter(value);
  }

  slider.addEventListener('input', handleSliderInput);

  // Render inicial
  updateCountDisplay(slider.value);
  renderLitter(parseInt(slider.value, 10));
})();
