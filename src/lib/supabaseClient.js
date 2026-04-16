import { createClient } from '@supabase/supabase-js'

/*
 * Configuración de Supabase
 *
 * Para conectar con tu proyecto de Supabase, crea un archivo llamado `.env` en 
 * la raíz de este proyecto (junto a package.json) con el siguiente contenido:
 * 
 * VITE_SUPABASE_URL=tu_url_de_supabase_aqui
 * VITE_SUPABASE_ANON_KEY=tu_anon_key_de_supabase_aqui
 * 
 * Al desplegar a Cloudflare Pages, asegúrate de configurar estas mismas
 * variables de entorno en las "Environment variables" de los ajustes de Cloudflare.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tu-proyecto.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'public-anon-key'

// Solo crea el cliente si existen las variables 
export const supabase = createClient(supabaseUrl, supabaseKey)
