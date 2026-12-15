# FORM27

App web progresiva para explorar recetas, movimiento y seguimiento personal
con un enfoque flexible y sostenible.

## Ejecutar en una computadora

Necesitas Node.js 22 o superior. En la carpeta del proyecto ejecuta:

```bash
npm install
npm run dev
```

Vite mostrará una dirección local para abrir la app.

## Publicar en GitHub Pages

1. Sube todos los archivos respetando sus carpetas.
2. Abre Settings > Pages.
3. En Build and deployment selecciona GitHub Actions.
4. Abre Actions y revisa el flujo de publicación.
5. Cuando termine correctamente, GitHub mostrará la URL pública.

La configuración espera un repositorio llamado `FORM27`. Si usas otro nombre,
cambia `/FORM27/` en `vite.config.ts`.

## Privacidad y alcance

Favoritos y registros de peso se guardan en el navegador. No se envían a un
servidor. Los respaldos JSON pueden contener datos personales: consérvalos en
privado y no los subas al repositorio.

Incluye 20 recetas y 12 ejercicios. Nutrición y costos son aproximados. Los
enlaces de demostración abren búsquedas de videos, no videos directos verificados.
Esta no es una aplicación médica.

## Siguientes mejoras

Más recetas, videos directos revisados, rutinas configurables, registro de
series y repeticiones, gráficas e importación de respaldos.
