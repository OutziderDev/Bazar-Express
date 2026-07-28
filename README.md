# Bazar de Ventas - Inventario

<!-- Agregar screenshot de la app aqui -->
<!-- ![Screenshot](./screenshot.png) -->

Gestion de inventario para bazar de ventas. PWA offline-first instalable desde el navegador, pensada para uso en ferias y eventos donde la conectividad puede ser inestable.

**[Ver app en vivo](https://outziderdev.github.io/gestor-de-inventario/)**

## Caracteristicas

- **PWA instalable** - Se puede instalar como app nativa desde el navegador (Android, iOS, desktop)
- **Offline-first** - Funciona sin conexion gracias al Service Worker y cache de assets
- **Inventario** - Agregar, buscar y despachar productos con control de stock
- **Historial de ventas** - Registro de cada despacho con metodo de cobro (Cash / Yappy)
- **Resumen** - Totales de ventas, cantidad despachada, y desglose por metodo de pago
- **Nueva feria** - Reset completo del inventario y historial para empezar de cero
- **Dark theme** - Interfaz oscura con acentos sky-blue, optimizada para movil
- **Datos locales** - Todo se almacena en `localStorage`, sin necesidad de backend

## Instalacion local

```bash
git clone https://github.com/outziderdev/gestor-de-inventario.git
cd gestor-de-inventario
npm install
```

Para ejecutar en desarrollo:

```bash
npx serve .
```

Luego abre `http://localhost:3000` en el navegador.

## Estructura del proyecto

```
.
├── index.html          # Pagina principal - inventario
├── historial.html      # Historial de ventas
├── manifest.json       # Manifest PWA
├── sw.js               # Service Worker (cache offline)
├── css/
│   └── styles.css      # Estilos (dark theme)
├── js/
│   ├── app.js          # Logica principal del inventario
│   └── historial.js    # Logica del historial de ventas
├── data/
│   └── inventario.json # Datos iniciales de ejemplo
├── icons/              # Iconos PWA (72-512px)
└── generate-icons.js   # Script para generar iconos
```

## Tecnologias

- HTML5 / CSS3 / JavaScript (vanilla)
- Service Worker API (offline caching)
- localStorage (persistencia de datos)
- Web App Manifest (PWA)

## Licencia

MIT
