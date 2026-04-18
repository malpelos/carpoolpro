import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { Usuario, TurnoHistorial } from '../types';

export function useCarpool() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [historial, setHistorial] = useState<TurnoHistorial[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { data: usersData, error: usersError } = await supabase
        .from('usuarios')
        .select('*')
        .order('nombre');

      const { data: historyData, error: historyError } = await supabase
        .from('historial')
        .select(`
          *,
          conductor:usuarios!conductor_id(nombre),
          librador:usuarios!libranza_id(nombre)
        `)
        .order('fecha', { ascending: false });

      if (usersError) throw usersError;
      if (historyError) throw historyError;

      // Calcular balances
      const processedUsers = (usersData as Usuario[]).map(user => {
        const drivingCount = historyData?.filter(h => h.conductor_id === user.id).length || 0;
        const libranzaCount = historyData?.filter(h => h.libranza_id === user.id).length || 0;
        return {
          ...user,
          balance: (drivingCount - libranzaCount) + (user.balance_offset || 0),
        };
      });

      setUsuarios(processedUsers);
      setHistorial(historyData as any);
    } catch (err) {
      console.error('Error fetching carpool data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const registrarTurno = async (conductorId: string, libranzaId: string | null) => {
    const { error } = await supabase.from('historial').insert([{
      conductor_id: conductorId,
      libranza_id: libranzaId,
      fecha: new Date().toISOString().split('T')[0]
    }]);
    if (error) throw error;
    await fetchData();
  };

  const addUsuario = async (nombre: string) => {
    // Para nuevos usuarios, asignar la media del balance actual
    const activeUsers = usuarios.filter(u => u.activo);
    const avgBalance = activeUsers.length > 0
      ? activeUsers.reduce((acc, curr) => acc + (curr.balance || 0), 0) / activeUsers.length
      : 0;

    const { error } = await supabase.from('usuarios').insert([{
      nombre,
      activo: true,
      balance_offset: avgBalance
    }]);
    if (error) throw error;
    await fetchData();
  };

  const toggleUsuarioEstado = async (id: string, actualEstado: boolean) => {
    const nuevoEstado = !actualEstado;
    let balanceOffset = usuarios.find(u => u.id === id)?.balance_offset || 0;

    // Si vuelve de baja, ajustar el offset para que tenga la media
    if (nuevoEstado) {
      const others = usuarios.filter(u => u.activo && u.id !== id);
      const avgBalance = others.length > 0
        ? others.reduce((acc, curr) => acc + (curr.balance || 0), 0) / others.length
        : 0;
      
      // Saldo actual sin offset = driving - libranza
      const historyOfUser = historial;
      const d = historial.filter(h => h.conductor_id === id).length;
      const l = historial.filter(h => h.libranza_id === id).length;
      const currentRawBalance = d - l;
      
      // Queremos que currentRawBalance + nuevoOffset = avgBalance
      balanceOffset = avgBalance - currentRawBalance;
    }

    const { error } = await supabase.from('usuarios').update({ 
      activo: nuevoEstado,
      balance_offset: balanceOffset
    }).eq('id', id);
    if (error) throw error;
    await fetchData();
  };

  const eliminarUsuario = async (id: string) => {
    const { error } = await supabase.from('usuarios').delete().eq('id', id);
    if (error) throw error;
    await fetchData();
  };

  const getSugerencias = () => {
    const activos = usuarios.filter(u => u.activo);
    return [...activos].sort((a, b) => (a.balance || 0) - (b.balance || 0)).slice(0, 2);
  };

  return {
    usuarios,
    historial,
    loading,
    registrarTurno,
    addUsuario,
    toggleUsuarioEstado,
    eliminarUsuario,
    getSugerencias,
    refresh: fetchData
  };
}
