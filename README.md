# Radar Cafetero Colombia

Sitio estático sin claves API ni servicios de pago. Precio de referencia para pergamino seco (125 kg, FR 94). La versión inicial contiene 15 observaciones del 6 al 27 de noviembre de 2026; el último dato de $2.175.000, NY 275,55 ¢/lb y tasa FNC $3.488 está publicado en https://federaciondecafeteros.org/transparencia-fepc/. Histórico inicial: https://mas57.co/precio-del-cafe (republicación de FNC). No se han rellenado fechas faltantes.

## Publicación en GitHub Pages
1. Crea un repositorio público con rama `main`. Descomprime el ZIP y sube **el contenido** de la carpeta `radar-cafetero`, no una carpeta adicional. Deben quedar `index.html`, `styles.css`, `app.js`, `seed.js`, `data.json`, `scripts/` y `.github/workflows/actualizar.yml` en la raíz. Para no omitir `.github`, usa Git desde VS Code o GitHub Desktop.
2. En Settings > Pages > Build and deployment > Source selecciona **GitHub Actions**.
3. En Actions, habilita workflows si están desactivados. Abre “Actualizar mercado y publicar” > Run workflow > main. Si falla el push, revisa los permisos de Actions y las reglas de protección de la rama. GitHub debe permitir a la acción escribir en main.
4. Cuando finalice, Settings > Pages muestra la URL del sitio. Compártela con tu padre.

La acción se programa de lunes a viernes a las 7:17, 12:17 y 17:17, hora Colombia (UTC-5). GitHub puede demorar u omitir ejecuciones; en repositorios públicos inactivos puede desactivar los cron. La FNC puede publicar a otra hora o no publicar en festivos. El botón de consulta descarga `data.json` nuevamente, no dispara el workflow. Si quieres una consulta nueva fuera de horario, ejecuta Run workflow desde GitHub. La página conserva y fecha los últimos datos si la consulta falla. El workflow obtiene los indicadores desde el HTML oficial; si la FNC cambia su estructura, habrá que adaptar scripts/update.mjs. Los indicadores solo se muestran cuando corresponden a la misma fecha que el precio.

## Uso local
Abre index.html directamente (usa el respaldo seed.js; puede avisar que no puede actualizar). O ejecuta `python -m http.server 8000` en esta carpeta y entra en http://localhost:8000. Para consultar la FNC manualmente con Node.js 22+: `node scripts/update.mjs`.

## Metodología
El radar calcula frecuencias observadas de subida (>0,25%), estabilidad (±0,25%) y bajada (<−0,25%) para 1, 3 o 5 publicaciones disponibles, hasta 252 observaciones. No equivale a días calendario; las ventanas pueden superponerse y hay fechas faltantes. No hay modelo de IA entrenado ni validación prospectiva. No son probabilidades futuras calibradas, y con menos de 30 ventanas se muestra una advertencia. Los percentiles 10 y 90 describen movimientos históricos, no intervalos predictivos. Noticias, clima, futuros en vivo y precios locales no se consultan automáticamente. No hay chat generativo; la evaluación se recalcula con reglas transparentes cada vez que se consulta o cambia el horizonte. Las cifras no sustituyen una cotización local.

Calculadora: ingresos = cantidad × (1 − merma) × precio de venta; inversión = cantidad × compra; gastos = cantidad × gastos unitarios; resultado = ingresos − inversión − gastos; venta mínima = (compra + gastos unitarios)/(1 − merma); compra máxima = venta × (1 − merma) − gastos − ganancia objetivo. El escenario de estrés supone un descenso proporcional del precio de venta local. Los datos ingresados se guardan solo en el navegador.

No es asesoría financiera. No uses la referencia nacional como garantía de venta ni arriesgues capital basándote únicamente en el radar.
