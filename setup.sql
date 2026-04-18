-- Script SQL para Carpool PRO
-- Ejecuta esto en el Editor SQL de Supabase

-- Tabla de Usuarios
CREATE TABLE usuarios (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nombre TEXT NOT NULL,
    activo BOOLEAN DEFAULT true,
    balance_offset FLOAT DEFAULT 0, -- Para manejar reincorporaciones con la media
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Tabla de Historial de Turnos
CREATE TABLE historial (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    fecha DATE DEFAULT CURRENT_DATE NOT NULL,
    conductor_id UUID REFERENCES usuarios(id) ON DELETE CASCADE NOT NULL,
    libranza_id UUID REFERENCES usuarios(id) ON DELETE CASCADE, -- Usuario que libra ese día (opcional)
    notas TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Habilitar Row Level Security (RLS)
ALTER TABLE usuarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE historial ENABLE ROW LEVEL SECURITY;

-- Crear políticas simples para acceso total (Ajustar en producción)
CREATE POLICY "Permitir todo a usuarios autenticados" ON usuarios FOR ALL USING (true);
CREATE POLICY "Permitir todo a usuarios autenticados" ON historial FOR ALL USING (true);
