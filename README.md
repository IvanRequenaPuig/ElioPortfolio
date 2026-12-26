# Iván Requena Puig — Portfolio Interactivo

> Un sitio web personal de diseñador y desarrollador creativo con atmósfera, partículas WebGL, tipografía expresiva y estudios de caso inmersivos.

![Estado](https://img.shields.io/badge/estado-listo-success)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)
![Stack](https://img.shields.io/badge/stack-HTML%2FCSS%2FJS%2FWebGL-orange)

---

## 👤 Autor

**Iván Requena Puig**  
Diseñador & Desarrollador Creativo  

Este proyecto es una recreación y adaptación modular de un portfolio de alta calidad, reescrito, separado en archivos independientes y completamente traducido al español para facilitar su estudio, mantenimiento y reutilización.

---

## ✨ Características principales

### Experiencia visual
- **Héroe tipográfico animado** con tres composiciones posibles (`plume`, `eclipse`, `tide`)
- **Cursor personalizado** que reacciona al contenido y a los enlaces
- **Sistema de partículas y pigmentos** (WebGL / canvas) que “pinta” cada proyecto
- **Transiciones de niebla (fog)** y máscaras de scroll suaves
- **Modo reducido de movimiento** respetando `prefers-reduced-motion`

### Secciones interactivas
| Sección | Descripción |
|---------|-------------|
| **Trabajo / Atelier** | Cinco proyectos presentados como pigmentos. Scroll pinning y transición de color |
| **Estudios de caso** | Paneles modales con demostraciones interactivas (vidrio, almanaque, torno, atlas sonoro, sala de viento) |
| **Estudio / Proceso** | Capas de trabajo (pintura → luz → movimiento) |
| **Experiencia** | Postales 3D de ciudades (Florencia, París, etc.) con giro de carta |
| **Reconocimientos** | Lista con valores orbitales animados |
| **Viento** | Control interactivo de fuerza del viento con visualización en tiempo real |

### Tipografía y color
- 4 sistemas tipográficos intercambiables vía `?type=` (salon, signal, brush, note)
- 5 paletas de color temáticas de clima vía `?palette=`
- Variables CSS modernas (`@property`, `color-mix`, container queries)

### Accesibilidad y rendimiento
- Navegación por teclado completa
- `aria-*` labels traducidos
- Fallback sin WebGL (versión estática legible)
- Fuentes cargadas de forma condicional (Google Fonts + Fontshare)

---

## 🛠 Stack tecnológico

| Tecnología | Uso |
|------------|-----|
| **HTML5 semántico** | Estructura y accesibilidad |
| **CSS moderno** | Custom properties, Grid 12 columnas, `@property`, máscaras, container queries |
| **JavaScript vanilla** | Sin frameworks. Módulos por responsabilidad |
| **WebGL / Canvas 2D** | Partículas, pigmentos, demostraciones interactivas |
| **Three.js** (CDN) | Algunas escenas 3D ligeras |
| **Tailwind CSS** (CDN) | Utilidades puntuales |
| **Fontshare + Google Fonts** | Zodiak, Switzer, Syne, Boska, Instrument Serif, Geist… |

### Estructura de archivos (modular)

```
elio-portfolio/
├── index.html              # Página principal (español)
├── README.md               # Este archivo
├── css/
│   ├── main-0.css          # Variables, reset, layout base
│   ├── hero.css            # Composiciones del héroe y barra
│   ├── portfolio.css       # Atelier, estudios de caso, servicios
│   ├── studio.css          # Sección estudio, postales, viento
│   ├── portrait.css        # Retrato y biografía
│   └── story.css           # Narrativa y transiciones de historia
└── js/
    ├── still.js            # Generación de imágenes estáticas
    ├── frames.js           # Sistema de fotogramas
    ├── pigment.js          # Sistema de pigmentos / color
    ├── drips.js            # Efectos de goteo
    ├── world.js            # Mundo / escena principal WebGL
    ├── studies.js          # Estudios de caso
    ├── postcards.js        # Postales 3D de experiencia
    ├── editions.js         # Ediciones / variantes
    ├── studio.js           # Lógica del estudio
    ├── portrait.js         # Retrato interactivo
    ├── hero.js             # Animaciones del héroe
    ├── story.js            # Narrativa de scroll
    ├── demonstrations.js   # Demos interactivas de los 5 proyectos
    ├── portfolio.js        # Orquestación de proyectos y modal
    └── inline-*.js         # Cargadores de fuentes y utilidades
```

---

## 🚀 Cómo usar

### Requisitos
- Navegador moderno con soporte WebGL (Chrome, Firefox, Safari, Edge)
- Servidor local recomendado (por CORS y módulos)

### Arranque rápido

```bash
# Con Python
python3 -m http.server 8080

# Con Node (si tienes npx)
npx serve .

# Luego abre
http://localhost:8080
```

### Parámetros de URL

| Parámetro | Valores | Efecto |
|-----------|---------|--------|
| `?type=`  | `1` salon · `2` signal · `3` brush · `4` note | Familia tipográfica |
| `?palette=` | `1`–`5` | Paleta de color (clima) |
| `#study-maison-verre` etc. | — | Abre un estudio de caso concreto |

Ejemplo:
```
http://localhost:8080/?type=2&palette=2
```

---

## 📸 Capturas recomendadas (para documentación)

Para generar capturas de calidad:

1. **Héroe** — Vista completa del título tipográfico + cursor personalizado
2. **Atelier** — Proyecto activo con pigmento y barra de progreso
3. **Estudio de caso** — Modal abierto con demostración interactiva
4. **Postales** — Cartas 3D de experiencia (Florencia / París)
5. **Control de viento** — Gauge interactivo + visualización
6. **Versión sin WebGL** — Añadir clase o desactivar GL para mostrar el fallback

Herramientas sugeridas:
- DevTools → Capture node screenshot
- Extensiones como “Full Page Screen Capture”
- Observa el parámetro `?palette=` y `?type=` para variedad visual

---

## 🎨 Proyectos incluidos (pigmentos)

| Proyecto | Pigmento | Descripción breve |
|----------|----------|-------------------|
| **Maison Verre** | Naranja de cadmio (PO20) | Tienda de cristal — peso visual del vidrio |
| **Fieldnotes** | Verde ftalo (PG7) | Diario atlántico — oleaje y viento en una frase |
| **Halden** | Grafito (PBk10) | Relojería — giro de caja de acero bajo la luz |
| **Atlas del Silencio** | Siena tostada (PBr7) | Lugares tranquilos de Escocia + sonido |
| **Mistral** | Ultramar (PB29) | Instalación de viento y luz en Marsella |

---

## ♿ Accesibilidad y fallbacks

- Sin WebGL: el sitio se degrada a una versión estática limpia y legible
- `prefers-reduced-motion`: se eliminan animaciones no esenciales
- Navegación completa por teclado
- Etiquetas ARIA traducidas al español
- Contraste revisado en las 5 paletas

---

## 📝 Notas de desarrollo

- El código original estaba monolítico (un solo HTML de ~836 KB).
- Se ha **separado** en CSS y JS independientes para facilitar la lectura y el mantenimiento.
- Todos los textos de interfaz visibles se han **traducido al español**.
- Algunas cadenas internas de demostraciones (estudios) mantienen nombres de proyectos originales por coherencia con los assets.
- El autor de esta versión modular y traducida es **Iván Requena Puig**.

---

## 📄 Licencia

MIT — Úsalo, modifícalo y aprende de él.

---

## 🙏 Créditos

- Inspiración y arquitectura original: portfolio de alta calidad con WebGL y tipografía expresiva.
- Tipografías: Fontshare (Zodiak, Switzer, Boska, Satoshi) y Google Fonts (Syne, Instrument Serif, Geist…).
- Three.js para soporte 3D ligero.

---

**Hecho con cuidado por Iván Requena Puig**  
Diseño · Código · Atmósfera
