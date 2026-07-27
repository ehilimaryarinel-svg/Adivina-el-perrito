# Luna & Max — Selector de Cachorritos 🐶

Mini-app web para elegir cuántos cachorritos habrá y personalizar el género (niño/niña) de cada uno, con cachorritos dibujados en SVG (no íconos genéricos).

## Estructura del proyecto

```
luna-max-quiniela/
├── index.html      → estructura de la página
├── styles.css       → estilos (paleta pastel, slider, animaciones)
├── script.js        → generación de cachorritos SVG e interactividad
└── README.md
```

No usa frameworks ni dependencias externas (solo las fuentes de Google Fonts vía CDN), así que no requiere `npm install` ni build step.

## Cómo probarlo localmente

Simplemente abre `index.html` en el navegador, o usa un servidor local rápido:

```bash
npx serve .
```

## Subir a GitHub

```bash
git init
git add .
git commit -m "Selector de cachorritos Luna & Max"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
git push -u origin main
```

## Desplegar en Vercel

1. Entra a [vercel.com](https://vercel.com) e inicia sesión.
2. "Add New Project" → importa el repositorio de GitHub que acabas de crear.
3. Como es un sitio estático, Vercel lo detecta automáticamente (no requiere configuración de build: déjalo en blanco / "Other").
4. Deploy 🚀 — en un minuto tendrás tu URL pública.

También puedes desplegar sin GitHub, arrastrando la carpeta directamente en [vercel.com/new](https://vercel.com/new) o usando la CLI:

```bash
npm i -g vercel
vercel
```

## Personalización rápida

- **Cambiar colores**: edita las variables al inicio de `styles.css` (`:root { ... }`).
- **Cambiar tonos de pelaje**: edita el arreglo `FUR_PALETTES` en `script.js`.
- **Cambiar máximo de cachorritos**: cambia `max` en el `<input type="range">` de `index.html` y `MAX_PUPPIES` en `script.js`.
- El estado de cada cachorrito (niño/niña) se guarda en `localStorage`, así que persiste si recargas la página.
