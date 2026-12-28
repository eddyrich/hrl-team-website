HRL TEAM WEBSITE — INTEGRATED COMPETITIONS AND RESULTS

Este paquete conserva el sitio y el módulo de setups existente.

NUEVO:
- competitions.html consume el catálogo público /competitions.
- admin-competitions.html permite alta, edición y activación/desactivación del catálogo.
- results.html muestra únicamente resultados colectivos de equipos HRL.
- admin-results.html permite registrar eventos, resultados de equipos y resultados individuales.
- El catálogo competitions es independiente de result_events. El nombre del torneo/ligas se captura como texto en cada evento.

BACKEND:
- Worker actualizado: HRL_TEAM_WORKER_v22.txt / .js
- Reemplaza el código del Worker en Cloudflare y despliega antes de usar las páginas nuevas.
- No se requiere SQL adicional para competitions ni para las tablas result_events, pilot_results y team_results ya creadas.

IMPORTANTE:
- El módulo de setups no fue modificado.
- Los cambios no están desplegados automáticamente; debes publicar el Worker y subir este sitio a GitHub Pages.
