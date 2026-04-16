import { useState } from 'react';
import { Users, Calendar as CalendarIcon, TrendingUp, Bell } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as PieTooltip } from 'recharts';
import { useDatabase } from '../context/DatabaseContext';

const COLORS = ['#06b2c2', '#10b981', '#f59e0b']; // Cyan, Green, Amber

const notificaciones = [
  { id: 1, texto: 'Ana García registró medidas (↑ Grasa).', tiempo: 'hace 2 horas', tipo: 'warning' },
];

export default function Dashboard() {
  const { patients, appointments } = useDatabase();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppts = appointments.filter(a => a.fecha === todayStr).length;

  const dataAdherencia = [
    { name: 'Excelente (>90%)', value: 45 },
    { name: 'Buena (70-90%)', value: 30 },
  ];

  return (
    <div className="flex-col animate-entrance">
      
      {/* Banner Principal con Imagen Fotográfica */}
      <div style={{ position: 'relative', width: '100%', height: '180px', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', marginBottom: '8px', boxShadow: 'var(--shadow-sm)' }}>
         {/* Imagen alojada externa (Unsplash) - Alta calidad y veloz */}
         <img 
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80" 
            alt="Nutrición y Salud"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
         />
         {/* Overlay (Degradado) para asegurar lectura correcta del texto */}
         <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(4, 139, 153, 0.9) 10%, rgba(4, 139, 153, 0.4) 60%, transparent 100%)' }} />
         
         {/* Texto sobre la imagen */}
         <div style={{ position: 'absolute', top: '50%', left: '32px', transform: 'translateY(-50%)', color: 'white' }}>
            <h1 style={{ fontSize: '2.2rem', margin: 0, fontWeight: 800, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Resumen Automático</h1>
            <p style={{ margin: '8px 0 0 0', fontWeight: 500, fontSize: '1rem', opacity: 0.9 }}>Bienvenido de nuevo. Tu consultorio nutricional al día.</p>
         </div>
      </div>
      
      {/* Metrics Row */}
      <div className="grid-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <div className="premium-card" style={{ animationDelay: '0.1s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="premium-label">Pacientes en Seguimiento</div>
              <div className="text-value">{patients.length}</div>
            </div>
            <div style={{ background: 'var(--cyan-light)', padding: '12px', borderRadius: '50%' }}>
               <Users size={28} color="var(--cyan-primary)" opacity={0.9} />
            </div>
          </div>
        </div>
        
        <div className="premium-card" style={{ animationDelay: '0.2s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="premium-label">Consultas Programadas (Hoy)</div>
              <div className="text-value">{todayAppts}</div>
            </div>
            <div style={{ background: 'var(--cyan-light)', padding: '12px', borderRadius: '50%' }}>
               <CalendarIcon size={28} color="var(--cyan-primary)" opacity={0.9} />
            </div>
          </div>
        </div>

        <div className="premium-card" style={{ animationDelay: '0.3s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="premium-label">Progreso Promedio Mensual</div>
              <div className="text-value" style={{color: '#10b981'}}>+12.4%</div>
            </div>
            <div style={{ background: '#e6fcf2', padding: '12px', borderRadius: '50%' }}>
               <TrendingUp size={28} color="#10b981" opacity={0.9} />
            </div>
          </div>
        </div>
      </div>

      <div className="desktop-grid-2" style={{ marginTop: '8px' }}>
        {/* Adherence Chart */}
        <div className="premium-panel" style={{ height: '100%', marginBottom: 0, animationDelay: '0.4s' }}>
          <h2 className="premium-title" style={{ fontSize: '1.25rem' }}>Índice de Adherencia Dietética</h2>
          <div style={{ height: '260px', width: '100%', position: 'relative' }}>
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={dataAdherencia}
                   innerRadius={65}
                   outerRadius={95}
                   paddingAngle={4}
                   dataKey="value"
                   stroke="none"
                 >
                   {dataAdherencia.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} style={{ outline: 'none' }} />
                   ))}
                 </Pie>
                 <PieTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
               </PieChart>
             </ResponsiveContainer>
             <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <strong style={{ fontSize: '1.8rem', color: 'var(--gray-dark)', fontWeight: 800 }}>82%</strong>
                <br /><small className="premium-label" style={{ fontSize: '0.7rem' }}>Global</small>
             </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="premium-panel" style={{ height: '100%', marginBottom: 0, animationDelay: '0.5s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={20} color="var(--cyan-primary)" />
              <h2 className="premium-title" style={{ margin: 0, fontSize: '1.25rem' }}>Bandeja de Monitoreo</h2>
            </div>
          </div>
          
          {notificaciones.length > 0 ? (
             <div className="flex-col" style={{ gap: '12px' }}>
               {notificaciones.map(n => (
                 <div key={n.id} style={{ 
                   padding: '16px', 
                   borderLeft: `4px solid ${n.tipo === 'warning' ? '#f59e0b' : '#10b981'}`,
                   backgroundColor: 'var(--gray-bg)',
                   borderRadius: '0 12px 12px 0',
                   transition: 'transform 0.2s',
                   cursor: 'pointer'
                 }}
                 onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                 onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                 >
                   <div style={{ fontSize: '0.9rem', marginBottom: '6px', fontWeight: 600, color: 'var(--gray-dark)' }}>{n.texto}</div>
                   <div className="premium-label" style={{ fontSize: '0.7rem' }}>{n.tiempo}</div>
                 </div>
               ))}
             </div>
          ) : (
            <div style={{ padding: '32px', textAlign: 'center' }}>
               <Bell size={40} color="var(--brand-gray)" opacity={0.3} style={{ marginBottom: '12px' }}/>
               <div style={{ color: 'var(--gray-medium)', fontWeight: 500 }}>No hay alertas clínicas.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
