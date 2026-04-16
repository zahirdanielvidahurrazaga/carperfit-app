import { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';

export default function Agenda() {
  const { patients, appointments, addAppointment } = useDatabase();

  const [formAgenda, setFormAgenda] = useState({
    id_paciente: '', fecha: '', hora: '', motivo: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addAppointment({
      id_paciente: formAgenda.id_paciente,
      fecha: formAgenda.fecha,
      hora: formAgenda.hora,
      motivo: formAgenda.motivo,
      estado: 'Pendiente'
    });
    setFormAgenda({ id_paciente: '', fecha: '', hora: '', motivo: '' });
  };

  const getPatientName = (id) => patients.find(p => p.id === id)?.nombre || 'Desconocido';

  const currentDays = [13, 14, 15, 16, 17, 18, 19];
  const dayLabels = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  return (
    <div className="flex-col animate-entrance">
      
      {/* Banner Principal con Imagen Fotográfica */}
      <div style={{ position: 'relative', width: '100%', height: '180px', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', marginBottom: '8px', boxShadow: 'var(--shadow-sm)' }}>
         <img 
            src="https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80" 
            alt="Agenda y Calendario"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
         />
         <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(4, 139, 153, 0.9) 10%, rgba(4, 139, 153, 0.4) 60%, transparent 100%)' }} />
         
         <div style={{ position: 'absolute', top: '50%', left: '32px', transform: 'translateY(-50%)', color: 'white' }}>
            <h1 style={{ fontSize: '2.2rem', margin: 0, fontWeight: 800, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Agenda de Consultas</h1>
            <p style={{ margin: '8px 0 0 0', fontWeight: 500, fontSize: '1rem', opacity: 0.9 }}>Organiza tu tiempos y citas presenciales.</p>
         </div>
      </div>
      
      <div className="desktop-grid-2" style={{ gridTemplateColumns: 'minmax(280px, 1fr) 2fr', marginTop: '16px' }}>
        
        {/* Columna Izquierda: Formulario nuevo */}
        <div className="premium-panel" style={{ height: 'fit-content' }}>
          <h2 className="premium-title" style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Programar Consulta</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleSubmit}>
            <div>
              <label className="premium-label" style={{ display: 'block', marginBottom: '8px' }}>Paciente Activo</label>
              <select className="premium-input" required value={formAgenda.id_paciente} onChange={e => setFormAgenda({...formAgenda, id_paciente: e.target.value})}>
                <option value="">Selecciona un paciente del directorio...</option>
                {patients.map(p => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <label className="premium-label" style={{ display: 'block', marginBottom: '8px' }}>Día</label>
                <input type="date" className="premium-input" required value={formAgenda.fecha} onChange={e => setFormAgenda({...formAgenda, fecha: e.target.value})} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <label className="premium-label" style={{ display: 'block', marginBottom: '8px' }}>Hora Cita</label>
                <input type="time" className="premium-input" required value={formAgenda.hora} onChange={e => setFormAgenda({...formAgenda, hora: e.target.value})} />
              </div>
            </div>
            <div>
              <label className="premium-label" style={{ display: 'block', marginBottom: '8px' }}>Motivo de la Consulta</label>
              <textarea className="premium-input" rows="3" placeholder="Ingreso, Ajuste Quincenal, Mensual, etc." value={formAgenda.motivo} onChange={e => setFormAgenda({...formAgenda, motivo: e.target.value})}></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{ marginTop: '8px', padding: '14px 24px' }}>
               Confirmar Espacio
            </button>
          </form>
        </div>

        {/* Columna Derecha: Grilla de Calendario + Tabla */}
        <div className="flex-col">
          
          <div className="premium-panel" style={{ marginBottom: 0 }}>
             <h2 className="premium-title" style={{ fontSize: '1.25rem' }}>Vista Semanal Rápida</h2>
             
             {/* Mini Calendar Visual Blocks */}
             <div className="tabs-nav" style={{ paddingBottom: '4px' }}>
                {currentDays.map((d, index) => {
                  const dayString = `2026-04-${d}`;
                  const isToday = dayString === new Date().toISOString().split('T')[0]; // Mock manual "hoy"
                  const apptsHoy = appointments.filter(c => c.fecha === dayString).length;
                  const hasAppt = apptsHoy > 0;
                  
                  return (
                    <div key={d} style={{ 
                      minWidth: '65px', flex: 1, textAlign: 'center', padding: '16px 8px', borderRadius: '12px',
                      border: `1px solid ${isToday ? 'var(--cyan-primary)' : hasAppt ? 'rgba(6, 178, 194, 0.3)' : '#eaeaea'}`,
                      backgroundColor: isToday ? 'var(--cyan-primary)' : hasAppt ? 'var(--cyan-light)' : 'var(--white)',
                      color: isToday ? 'var(--white)' : 'var(--gray-dark)',
                      boxShadow: isToday ? '0 4px 10px rgba(6, 178, 194, 0.2)' : 'none',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      cursor: 'default'
                    }}>
                      <div className="premium-label" style={{ color: isToday ? 'rgba(255,255,255,0.8)' : 'var(--brand-gray)', fontSize: '0.7rem', marginBottom: '4px' }}>{dayLabels[index]}</div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{d}</div>
                      {hasAppt ? (
                         <div style={{ width: '6px', height: '6px', background: isToday ? 'var(--white)' : 'var(--cyan-dark)', borderRadius: '50%', margin: '8px auto 0 auto' }} />
                      ) : (
                         <div style={{ width: '6px', height: '6px', margin: '8px auto 0 auto' }} />
                      )}
                    </div>
                  );
                })}
             </div>
          </div>

          <div className="premium-panel" style={{ marginBottom: 0 }}>
             <h2 className="premium-title" style={{ fontSize: '1.25rem' }}>Próximos Pacientes Programados</h2>
             
             {appointments.length > 0 ? (
               <div className="table-responsive">
                <table className="premium-table">
                  <thead>
                    <tr>
                      <th>Paciente</th>
                      <th>Fecha/Hora Asignada</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.slice().reverse().map(cita => (
                      <tr key={cita.id}>
                        <td style={{ fontWeight: 600 }}>{getPatientName(cita.id_paciente)}<br/><span style={{fontSize: '0.8rem', color: 'var(--gray-medium)', fontWeight: 400}}>{cita.motivo}</span></td>
                        <td>
                          <span style={{fontWeight: 500}}>{cita.fecha}</span> <br/>
                          <span className="premium-label" style={{ color: 'var(--cyan-primary)', fontSize: '0.8rem' }}>{cita.hora} Hrs</span>
                        </td>
                        <td>
                          <span className={`badge ${cita.estado === 'Pendiente' ? 'badge-pending' : 'badge-success'}`}>
                            {cita.estado}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
               </div>
             ) : (
               <div style={{ textAlign: 'center', padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 <div style={{ marginBottom: '16px', background: 'var(--gray-bg)', padding: '24px', borderRadius: '50%' }}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--brand-gray)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                      <path d="M8 14h.01"></path>
                      <path d="M12 14h.01"></path>
                      <path d="M16 14h.01"></path>
                      <path d="M8 18h.01"></path>
                      <path d="M12 18h.01"></path>
                      <path d="M16 18h.01"></path>
                    </svg>
                 </div>
                 <h3 style={{ margin: '0 0 8px 0', color: 'var(--gray-dark)' }}>Tu día está completamente libre</h3>
                 <p style={{ margin: 0, color: 'var(--gray-medium)', maxWidth: '300px' }}>No hay pacientes asignados en la agenda reciente. Programa una sesión usando el panel izquierdo.</p>
               </div>
             )}
          </div>

        </div>
      </div>
      
    </div>
  );
}
