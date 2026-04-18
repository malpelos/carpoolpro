import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Star, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { useCarpool } from '../hooks/useCarpool';
import { Usuario } from '../types';
import { cn } from '../lib/utils';

export function TurnosView() {
  const { usuarios, getSugerencias, registrarTurno, loading } = useCarpool();
  const [selectedConductor, setSelectedConductor] = useState<string | null>(null);
  const [selectedLibrador, setSelectedLibrador] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);

  const sugerencias = getSugerencias();
  const activos = usuarios.filter(u => u.activo);

  const handleRegistrar = async () => {
    if (!selectedConductor) return;
    try {
      setConfirming(true);
      await registrarTurno(selectedConductor, selectedLibrador);
      setSelectedConductor(null);
      setSelectedLibrador(null);
    } catch (error) {
      console.error('Error al registrar turno:', error);
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      {/* Sugerencias IA */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-indigo-600">
          <Star className="w-5 h-5 fill-indigo-600" />
          <h2 className="text-sm font-bold uppercase tracking-wider">Sugerencia Automática</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sugerencias.length === 0 ? (
            <div className="col-span-2 p-8 text-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 text-gray-400">
              No hay suficientes usuarios activos para sugerir.
            </div>
          ) : (
            sugerencias.map((u, i) => (
              <motion.button
                key={u.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setSelectedConductor(u.id)}
                className={cn(
                  "relative p-6 rounded-2xl text-left transition-all duration-300 border-2",
                  selectedConductor === u.id 
                    ? "bg-indigo-50 border-indigo-500 shadow-lg shadow-indigo-100" 
                    : "bg-white border-transparent shadow-sm hover:border-gray-200"
                )}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 text-xs font-medium uppercase mb-1">Candidato {i + 1}</p>
                    <h3 className="text-xl font-bold text-gray-900">{u.nombre}</h3>
                  </div>
                  <div className={cn(
                    "p-2 rounded-xl",
                    selectedConductor === u.id ? "bg-indigo-500 text-white" : "bg-gray-100 text-gray-400"
                  )}>
                    <Car className="w-6 h-6" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-500">Balance:</span>
                  <span className={cn(
                    "text-sm font-bold",
                    (u.balance || 0) < 0 ? "text-rose-500" : "text-emerald-500"
                  )}>
                    {u.balance}
                  </span>
                </div>
                {selectedConductor === u.id && (
                  <motion.div
                    layoutId="check-icon"
                    className="absolute -top-2 -right-2 bg-indigo-500 text-white rounded-full p-1"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </motion.div>
                )}
              </motion.button>
            ))
          )}
        </div>
      </section>

      {/* Selección Manual y Confirmación */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-6">
        <h2 className="text-gray-900 font-bold flex items-center gap-2">
          <Info className="w-5 h-5 text-gray-400" />
          Configurar Turno de Hoy
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-wide">
              ¿Quién conduce?
            </label>
            <div className="flex flex-wrap gap-2">
              {activos.map(u => (
                <button
                  key={u.id}
                  onClick={() => {
                    setSelectedConductor(u.id);
                    if (selectedLibrador === u.id) setSelectedLibrador(null);
                  }}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    selectedConductor === u.id 
                      ? "bg-gray-900 text-white shadow-md" 
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  {u.nombre}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2 tracking-wide">
              ¿Quién libra? (Opcional)
            </label>
            <div className="flex flex-wrap gap-2">
              {activos.filter(u => u.id !== selectedConductor).map(u => (
                <button
                  key={u.id}
                  onClick={() => setSelectedLibrador(selectedLibrador === u.id ? null : u.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    selectedLibrador === u.id 
                      ? "bg-amber-100 text-amber-700 border-2 border-amber-500" 
                      : "bg-gray-50 text-gray-500 border-2 border-transparent hover:bg-gray-100"
                  )}
                >
                  {u.nombre}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          disabled={!selectedConductor || confirming}
          onClick={handleRegistrar}
          className={cn(
            "w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2",
            selectedConductor 
              ? "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-lg shadow-indigo-100" 
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          )}
        >
          {confirming ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <>
              Confirmar Día <CheckCircle2 className="w-5 h-5" />
            </>
          )}
        </button>
        
        {!selectedConductor && (
          <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1">
            <AlertCircle className="w-3 h-3" /> Selecciona al menos un conductor
          </p>
        )}
      </section>
    </div>
  );
}
