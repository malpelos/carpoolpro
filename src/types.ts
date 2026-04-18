export interface Usuario {
  id: string;
  nombre: string;
  activo: boolean;
  balance_offset: number;
  created_at: string;
  // Calculado dinámicamente:
  balance?: number;
}

export interface TurnoHistorial {
  id: string;
  fecha: string;
  conductor_id: string;
  libranza_id: string | null;
  notas: string | null;
  created_at: string;
  // Joins:
  conductor?: { nombre: string };
  librador?: { nombre: string };
}

export type AppTab = 'turnos' | 'historial' | 'equipo';
