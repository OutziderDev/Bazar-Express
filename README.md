# Bazar Express
![Screenshot](./og-image.jpg)

Gestiona tus inventarios para bazares de ventas. PWA offline-first instalable desde el navegador, pensada para uso en ferias, bazares y eventos donde la conectividad puede ser inestable.

**[Ver app en vivo](https://outziderdev.github.io/Bazar-Express/)**

## Caracteristicas

- **PWA instalable** - Se puede instalar como app nativa desde el navegador. (Android, iOS, desktop)
- **Offline-first** - Funciona sin conexion gracias al Service Worker y cache de assets.
- **Inventario** - Agregar, buscar y despachar productos con control de stock
- **Historial de ventas** - Registro de cada despacho con metodo de cobro. (Cash / Yappy)
- **Resumen** - Totales de ventas, cantidad despachada, y desglose por metodo de pago.
- **Nueva feria** - Reset completo del inventario y historial para empezar de cero.
- **Dark theme** - Interfaz oscura optimizada para movil.
- **Datos locales** - Todo se almacena en `localStorage` (tu movil), sin necesidad de backend (bases de datos)

## Instalacion local

```bash
git clone https://github.com/outziderdev/Bazar-Express.git
cd gestor-de-inventario
npm install
```

Para ejecutar en desarrollo:

```bash
npx servor .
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
