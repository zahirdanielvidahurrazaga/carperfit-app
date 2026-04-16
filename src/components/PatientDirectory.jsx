import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDatabase } from '../context/DatabaseContext';

export default function PatientDirectory() {
  const { patients, addPatient } = useDatabase();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  
  const [formData, setFormData] = useState({
    nombre: '', edad: '', talla: '', peso_inicial: '', meta_peso: '', enfoque: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addPatient({
      nombre: formData.nombre,
      edad: parseInt(formData.edad),
      talla: parseInt(formData.talla),
      peso_inicial: parseFloat(formData.peso_inicial),
      meta_peso: parseFloat(formData.meta_peso),
      enfoque: formData.enfoque
    });
    setShowModal(false);
    setFormData({ nombre: '', edad: '', talla: '', peso_inicial: '', meta_peso: '', enfoque: '' });
  };

  return (
    <div className="flex-col animate-entrance">
      
      {/* Banner Principal con Imagen Fotográfica */}
      <div style={{ position: 'relative', width: '100%', height: '180px', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', marginBottom: '8px', boxShadow: 'var(--shadow-sm)' }}>
         <img 
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80" 
            alt="Directorio Médico"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
         />
         <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(4, 139, 153, 0.9) 10%, rgba(4, 139, 153, 0.4) 60%, transparent 100%)' }} />
         
         <div style={{ position: 'absolute', top: '50%', left: '32px', transform: 'translateY(-50%)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 'calc(100% - 64px)' }}>
            <div>
              <h1 style={{ fontSize: '2.2rem', margin: 0, fontWeight: 800, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Directorio Clínico</h1>
              <p style={{ margin: '8px 0 0 0', fontWeight: 500, fontSize: '1rem', opacity: 0.9 }}>Gestión maestra de perfiles y expedientes.</p>
            </div>
            <div>
              <button className="btn-primary" onClick={() => setShowModal(true)} style={{ background: 'var(--white)', color: 'var(--cyan-dark)', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>+ Nueva Apertura</button>
            </div>
         </div>
      </div>

      {patients.length > 0 ? (
        <div className="grid-cards" style={{ marginTop: '16px' }}>
          {patients.map((p, idx) => (
            <div key={p.id} className="premium-card" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <img
                  src={`https://ui-avatars.com/api/?name=${p.nombre}&background=e6f8fa&color=048b99&size=64`}
                  alt={p.nombre}
                  style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px solid var(--white)', boxShadow: '0 4px 12px rgba(6, 178, 194, 0.15)' }}
                />
                <div>
                  <h3 style={{ margin: '0 0 4px 0', color: 'var(--gray-dark)' }}>{p.nombre}</h3>
                  <span className="premium-label">{p.edad} años | {p.talla} cm</span>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', padding: '12px', backgroundColor: 'var(--gray-bg)', borderRadius: '8px' }}>
                <div>
                  <div className="premium-label" style={{ fontSize: '0.7rem' }}>Captura Inicial</div>
                  <div style={{ fontWeight: 700, color: 'var(--gray-dark)' }}>{p.peso_inicial} kg</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="premium-label" style={{ fontSize: '0.7rem' }}>Proyección</div>
                  <div style={{ fontWeight: 700, color: 'var(--cyan-primary)' }}>{p.meta_peso} kg</div>
                </div>
              </div>

              <button className="btn-secondary" style={{ width: '100%' }} onClick={() => navigate(`/progreso/${p.id}`)}>
                Abrir Expediente
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="premium-panel" style={{ textAlign: 'center', padding: '60px 20px', marginTop: '24px' }}>
           <div style={{ marginBottom: '16px', display: 'inline-block', background: 'var(--cyan-light)', padding: '24px', borderRadius: '50%' }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--cyan-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
           </div>
           <h3 style={{ margin: '0 0 8px 0', color: 'var(--gray-dark)', fontSize: '1.4rem' }}>Tu clínica está vacía</h3>
           <p style={{ margin: '0 auto 24px auto', color: 'var(--gray-medium)', maxWidth: '400px' }}>No tienes registros de pacientes activos en tu base de datos central.</p>
        </div>
      )}

      {/* Modal - Nuevo Paciente */}
      {showModal && (
        <div className="premium-modal-overlay">
          <div className="premium-modal">
            <h2 className="premium-title">Identificación y Toma de Signos</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="premium-label">Nombre del Paciente</label>
                <input required type="text" className="premium-input" value={formData.nombre} onChange={e => setFormData({...formData, nombre: e.target.value})} />
              </div>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label">Edad Clín. (años)</label>
                   <input required type="number" className="premium-input" value={formData.edad} onChange={e => setFormData({...formData, edad: e.target.value})} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label">Estatura (cm)</label>
                   <input required type="number" className="premium-input" value={formData.talla} onChange={e => setFormData({...formData, talla: e.target.value})} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label">Peso Basal (kg)</label>
                   <input required type="number" step="0.1" className="premium-input" value={formData.peso_inicial} onChange={e => setFormData({...formData, peso_inicial: e.target.value})} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label">Meta Prescrita (kg)</label>
                   <input required type="number" step="0.1" className="premium-input" value={formData.meta_peso} onChange={e => setFormData({...formData, meta_peso: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="premium-label">Dirección Terapéutica</label>
                <select required className="premium-input" value={formData.enfoque} onChange={e => setFormData({...formData, enfoque: e.target.value})}>
                  <option value="">Selecciona...</option>
                  <option value="Déficit Calórico (Grasa)">Déficit Calórico (Pérdida de grasa)</option>
                  <option value="Superávit (Hipertrofia)">Superávit (Aumento muscular)</option>
                  <option value="Mantenimiento Saludable">Recomposición Saludable</option>
                  <option value="Control Patológico">Control Patológico</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Declinar</button>
                <button type="submit" className="btn-primary">Aperturar Expediente</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
