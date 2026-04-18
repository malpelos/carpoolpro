import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, ArrowRight, UserCheck, UserMinus } from 'lucide-react';
import { useCarpool } from '../hooks/useCarpool';
import { motion } from 'motion/react';

export function HistorialView() {
  const { historial, loading } = useCarpool();

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (historial.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
        <div className="bg-gray-100 p-6 rounded-3xl">
          <Calendar className="w-12 h-12 text-gray-300" />
        </div>
        <div className="space-y-1">
          <h3 className="text-gray-900 font-bold">Sin registros</h3>
          <p className="text-gray-500 text-sm">El historial de viajes aparecerá aquí conforme se registren turnos.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-20">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Registros Recientes</h2>
      </div>

      <div className="space-y-3">
        {historial.map((h, i) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="text-center bg-gray-50 px-3 py-2 rounded-xl border border-gray-200 min-w-[70px]">
                <p className="text-[10px] font-bold text-gray-400 uppercase leading-tight">
                  {format(new Date(h.fecha), 'MMM', { locale: es })}
                </p>
                <p className="text-xl font-black text-gray-900 leading-tight">
                  {format(new Date(h.fecha), 'dd')}
                </p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-500" />
                  <span className="font-bold text-gray-900">{h.conductor?.nombre}</span>
                </div>
                {h.librador && (
                  <div className="flex items-center gap-2">
                    <UserMinus className="w-4 h-4 text-amber-500" />
                    <span className="text-sm text-gray-500">Libre: {h.librador?.nombre}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <ArrowRight className="w-5 h-5" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
