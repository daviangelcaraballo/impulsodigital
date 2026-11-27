// ============================================================
// progreso-extra.js — racha de días (se carga DESPUÉS de data.js)
// ============================================================
Object.assign(window.Progreso, {
  // Fecha local en formato 2026-10-22
  fecha(desplazamiento = 0) {
    const d = new Date();
    d.setDate(d.getDate() + desplazamiento);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  },
  // Días seguidos estudiando (se pierde si pasa un día sin estudiar)
  racha() {
    const p = this.leer();
    if (p.ultimoDia === this.fecha() || p.ultimoDia === this.fecha(-1)) return p.racha || 0;
    return 0;
  },
  // Se llama al completar una lección
  registrarDia() {
    const p = this.leer();
    const hoy = this.fecha();
    if (p.ultimoDia === hoy) return p.racha || 1;
    p.racha = (p.ultimoDia === this.fecha(-1)) ? (p.racha || 0) + 1 : 1;
    p.ultimoDia = hoy;
    this.guardar(p);
    return p.racha;
  }
});