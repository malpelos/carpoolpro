import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, UserPlus, Trash2, Power, TrendingUp, TrendingDown } from 'lucide-react';
import { useCarpool } from '../hooks/useCarpool';
import { cn } from '../lib/utils';

export function EquipoView() {
  const { usuarios, loading, addUsuario, toggleUsuarioEstado, eliminarUsuario } = useCarpool();
  const [newUserName, setNewUserName] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim()) return;
    try {
      await addUsuario(newUserName);
      setNewUserName('');
      setShowAddForm(false);
    } catch (err) {
      console.error('Error al añadir usuario:', err);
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
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
          <Users className="w-4 h-4" /> Integrantes del Grupo
        </h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
        >
          <UserPlus className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAdd}
            className="bg-gray-900 rounded-2xl p-4 overflow-hidden"
          >
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-gray-400 uppercase">Nombre del nuevo integrante</label>
              <div className="flex gap-2">
                <input
                  autoFocus
                  type="text"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="Ej: Juan Pérez"
                  className="flex-1 bg-gray-800 border-none text-white rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 placeholder-gray-600"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700 active:scale-95 transition-all text-nowrap"
                >
                  Añadir
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-3">
        {usuarios.map((u, i) => (
          <motion.div
            key={u.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className={cn(
              "p-4 rounded-2xl border flex items-center justify-between transition-all",
              u.activo ? "bg-white border-gray-100" : "bg-gray-50 border-transparent opacity-60"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center font-black text-lg",
                u.activo ? "bg-indigo-100 text-indigo-600" : "bg-gray-200 text-gray-400"
              )}>
                {u.nombre.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  {u.nombre}
                  {!u.activo && <span className="text-[10px] bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded font-bold uppercase tracking-tighter">Baja</span>}
                </h3>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-gray-400 font-bold uppercase">Balance</span>
                    <div className={cn(
                      "flex items-center gap-0.5 font-black text-sm",
                      (u.balance || 0) >= 0 ? "text-emerald-500" : "text-rose-500"
                    )}>
                      {(u.balance || 0) > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {u.balance}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleUsuarioEstado(u.id, u.activo)}
                title={u.activo ? "Dar de baja" : "Dar de alta"}
                className={cn(
                  "p-2 rounded-xl transition-all",
                  u.activo ? "bg-gray-100 text-amber-600 hover:bg-amber-50" : "bg-emerald-100 text-emerald-600 hover:bg-emerald-200"
                )}
              >
                <Power className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  if (confirm(`¿Eliminar a ${u.nombre}? Se perderán sus registros.`)) {
                    eliminarUsuario(u.id);
                  }
                }}
                className="p-2 bg-gray-100 text-gray-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
