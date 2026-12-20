// SIRIUS · Áreas de zona de ejemplo para la etapa RG-14a (v1.0 · 19/12/2026). Solo en la escena rg14a-zona o con ?areas=rg14a en otra escena (Coordinar visita).
// Quito con Centro, Sur y Valle de los Chillos dibujadas como áreas (Sur se superpone con Centro en su borde norte) y Norte y Valles Cumbayá y Tumbaco sin área
// (círculo de radio). Cambia la copia de SIRIUS_ZONAS antes de que SiriusZonas la lea; con la conexión real, las áreas salen de la base.
(function () {
  const W = window, q = (k) => { try { return new URLSearchParams(W.location.search).get(k) || ''; } catch (e) { return ''; } };
  if (q('escena') !== 'rg14a-zona' && q('areas') !== 'rg14a') return;
  const Z = W.SIRIUS_ZONAS, C = Z && Z.ciudades && Z.ciudades['1701']; if (!C || !Array.isArray(C.zonas)) return;
  const AREAS = {
    'z1701-2': [[-0.190, -78.535], [-0.190, -78.480], [-0.250, -78.480], [-0.250, -78.535]], /* Centro */
    'z1701-3': [[-0.238, -78.575], [-0.238, -78.505], [-0.320, -78.505], [-0.320, -78.575]], /* Sur: se cruza con Centro entre -0,250 y -0,238 */
    'z1701-4': [[-0.265, -78.490], [-0.265, -78.420], [-0.345, -78.420], [-0.345, -78.490]] /* Valle de los Chillos */ };
  C.zonas.forEach((z) => { if (AREAS[z.id]) z.area = AREAS[z.id].map((p) => p.slice()); });
})();
