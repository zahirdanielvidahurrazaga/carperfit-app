-- Archivo: database.sql
-- Propósito: Esquema de BD avanzado para CARPERfit V2 (Copiar en SQL Editor de Supabase)

-- 1. Tabla pacientes: id, foto_url, nombre_completo, edad, fecha_registro, meta_peso_inicial, meta_peso_final, adherencia_actual_percent.
CREATE TABLE pacientes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  foto_url TEXT,
  nombre_completo TEXT NOT NULL,
  edad INTEGER NOT NULL,
  meta_peso_inicial NUMERIC(5,2),
  meta_peso_final NUMERIC(5,2),
  adherencia_actual_percent INTEGER DEFAULT 0,
  fecha_registro TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Tabla mediciones: id, id_paciente, fecha, peso, grasa_corporal_percent, cintura, cadera, imc.
CREATE TABLE mediciones (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  id_paciente UUID REFERENCES pacientes(id) ON DELETE CASCADE,
  fecha TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  peso NUMERIC(5,2) NOT NULL,
  grasa_corporal_percent NUMERIC(5,2),
  cintura NUMERIC(5,2),
  cadera NUMERIC(5,2),
  imc NUMERIC(5,2),
  notas TEXT
);

-- 3. Tabla citas: id, id_paciente, fecha_hora, motivo, estado.
CREATE TABLE citas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  id_paciente UUID REFERENCES pacientes(id) ON DELETE CASCADE,
  fecha_hora TIMESTAMP WITH TIME ZONE NOT NULL,
  motivo TEXT,
  estado TEXT NOT NULL DEFAULT 'Pendiente' CHECK (estado IN ('Pendiente', 'Confirmada', 'Asistió', 'Cancelada')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Tabla planes_nutricionales: id, nombre_plan, kcal_objetivo, macros_distribucion_json.
CREATE TABLE planes_nutricionales (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  id_paciente UUID REFERENCES pacientes(id) ON DELETE CASCADE, -- opcional si es asignado a paciente específico
  nombre_plan TEXT NOT NULL,
  kcal_objetivo INTEGER,
  -- Guardaremos el split macro como JSON ej: {"proteinas": 30, "carbos": 40, "grasas": 30}
  macros_distribucion JSONB, 
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Tabla menus_semanales: id, id_plan, dia_semana, id_comida, nombre_alimento, porcion.
CREATE TABLE menus_semanales (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  id_plan UUID REFERENCES planes_nutricionales(id) ON DELETE CASCADE,
  dia_semana TEXT NOT NULL CHECK (dia_semana IN ('Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo')),
  tipo_comida TEXT NOT NULL, -- Ej: 'Desayuno', 'Comida', 'Cena', 'Colación 1'
  nombre_alimento TEXT NOT NULL,
  porcion TEXT
);
