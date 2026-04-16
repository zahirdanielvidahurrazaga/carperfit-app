import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { useDatabase } from '../context/DatabaseContext';

export default function PatientRecord() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { patients, progress, addMeasurement, calcIMC } = useDatabase();
  
  const [showMeasureModal, setShowMeasureModal] = useState(false);
  const [measureForm, setMeasureForm] = useState({ peso: '', grasa: '', cintura: '', notas: '' });

  const paciente = patients.find(p => p.id === id);
  const pacienteProgreso = progress[id] || [];

  if (!paciente) return <div style={{padding: '40px', textAlign: 'center'}}>Cargando datos clínicos o expediente no encontrado...</div>;

  const currentWeight = pacienteProgreso.length > 0 ? pacienteProgreso[pacienteProgreso.length - 1].peso : paciente.peso_inicial;
  const currentIMC = calcIMC(currentWeight, paciente.talla);

  const handleMeasurementSubmit = (e) => {
    e.preventDefault();
    addMeasurement(id, {
      fecha: new Date().toISOString().split('T')[0],
      peso: parseFloat(measureForm.peso),
      grasa: parseFloat(measureForm.grasa),
      cintura: parseFloat(measureForm.cintura),
      notas: measureForm.notas
    });
    setShowMeasureModal(false);
    setMeasureForm({ peso: '', grasa: '', cintura: '', notas: '' });
  };

  return (
    <div className="flex-col animate-entrance">
      
      {/* Banner Principal con Imagen Fotográfica para el Expediente */}
      <div style={{ position: 'relative', width: '100%', height: '140px', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', marginBottom: '16px', boxShadow: 'var(--shadow-sm)' }}>
         <img 
            src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80" 
            alt="Expediente Clínico"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
         />
         <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(4, 139, 153, 0.95) 10%, rgba(4, 139, 153, 0.5) 60%, transparent 100%)' }} />
         
         <div style={{ position: 'absolute', top: '50%', left: '20px', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: '20px', color: 'white' }}>
            <button 
              onClick={() => navigate('/pacientes')} 
              style={{ background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '50%', cursor: 'pointer', color: 'white', padding: '10px', backdropFilter: 'blur(4px)', transition: 'transform 0.2s' }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 style={{ fontSize: '2rem', margin: 0, fontWeight: 800, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Expediente Clínico</h1>
              <p style={{ margin: '4px 0 0 0', fontWeight: 500, fontSize: '0.9rem', opacity: 0.9 }}>Seguimiento histórico e indicadores biométricos.</p>
            </div>
         </div>
      </div>

      <div className="desktop-grid-2" style={{ gridTemplateColumns: 'minmax(280px, 1fr) 2.5fr' }}>
        
        {/* Columna Izquierda: Perfil */}
        <div className="premium-panel" style={{ height: 'fit-content' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <img 
               src={`https://ui-avatars.com/api/?name=${paciente.nombre}&background=e6f8fa&color=048b99&size=128`} 
               alt={paciente.nombre} 
               style={{ borderRadius: '50%', border: '4px solid var(--white)', boxShadow: '0 8px 24px rgba(6, 178, 194, 0.2)', marginBottom: '20px' }}
            />
            <h2 style={{ color: 'var(--gray-dark)', margin: 0 }}>{paciente.nombre}</h2>
            <p className="premium-label" style={{ marginTop: '8px' }}>{paciente.edad} años | {paciente.talla} cm</p>
          </div>
          
          <div className="premium-card" style={{ padding: '16px', border: 'none', background: 'var(--gray-bg)' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
               <span className="premium-label">Peso Actual:</span>
               <strong style={{ fontSize: '1.2rem' }}>{currentWeight} kg</strong>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
               <span className="premium-label">I.M.C Calculado:</span>
               <strong style={{ fontSize: '1.2rem', color: currentIMC > 25 ? '#f59e0b' : '#10b981' }}>{currentIMC}</strong>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span className="premium-label">Peso Meta:</span>
               <strong style={{ color: 'var(--cyan-primary)', fontSize: '1.1rem' }}>{paciente.meta_peso} kg</strong>
             </div>
          </div>
          
          <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }} onClick={() => setShowMeasureModal(true)}>
            + Registrar Evolución
          </button>
        </div>

        {/* Columna Derecha: Gráfico y Tabla */}
        <div className="flex-col">
          
          <div className="premium-panel" style={{ marginBottom: 0 }}>
            <h2 className="premium-title" style={{ fontSize: '1.25rem' }}>Curva de Evolución Corporal</h2>
            <div style={{ height: '320px', width: '100%', marginTop: '16px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={pacienteProgreso} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f4f5" />
                  <XAxis dataKey="fecha" stroke="var(--brand-gray)" tick={{fontSize: 12}} />
                  <YAxis yAxisId="left" stroke="var(--cyan-primary)" domain={['dataMin - 1', 'dataMax + 1']} tick={{fontSize: 12}}/>
                  <YAxis yAxisId="right" orientation="right" stroke="#fca311" domain={['dataMin - 1', 'dataMax + 1']} tick={{fontSize: 12}}/>
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                  <Line yAxisId="left" type="monotone" dataKey="peso" name="Peso (kg)" stroke="var(--cyan-primary)" strokeWidth={4} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
                  <Line yAxisId="right" type="monotone" dataKey="grasa" name="Grasa (%)" stroke="#fca311" strokeWidth={4} dot={{ strokeWidth: 2, r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
              {pacienteProgreso.length === 0 && (
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(2px)' }}>
                   <span style={{ color: 'var(--brand-gray)', fontWeight: 600 }}>Gráfico inactivo. Registre la primera medición.</span>
                </div>
              )}
            </div>
          </div>

          <div className="premium-panel" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '8px' }}>
              <h2 className="premium-title" style={{ margin: 0, fontSize: '1.25rem' }}>Registro Antropométrico Oficial</h2>
            </div>
            
            {pacienteProgreso.length > 0 ? (
               <div className="table-responsive">
                 <table className="premium-table">
                   <thead>
                     <tr>
                       <th>Fecha</th>
                       <th>Peso (kg)</th>
                       <th>Grasa (%)</th>
                       <th>Cintura (cm)</th>
                       <th>Observaciones</th>
                     </tr>
                   </thead>
                   <tbody>
                     {pacienteProgreso.slice().reverse().map((med) => (
                       <tr key={med.id}>
                         <td style={{color: 'var(--brand-gray)', fontSize: '0.9rem'}}>{med.fecha}</td>
                         <td style={{ fontWeight: 600 }}>{med.peso}</td>
                         <td>{med.grasa}</td>
                         <td>{med.cintura}</td>
                         <td style={{ color: 'var(--gray-medium)', maxWidth: '250px' }}>{med.notas || '-'}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            ) : (
               <div style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-medium)' }}>No hay archivo clínico. Comienza dando click en "Registrar Evolución".</div>
            )}
          </div>
        </div>
      </div>

      {/* Modal - Registrar Medida */}
      {showMeasureModal && (
        <div className="premium-modal-overlay">
          <div className="premium-modal">
            <h2 className="premium-title">Ingresar Avance Clínico</h2>
            <form onSubmit={handleMeasurementSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label">Peso Corporal (kg)</label>
                   <input required type="number" step="0.1" className="premium-input" value={measureForm.peso} onChange={e => setMeasureForm({...measureForm, peso: e.target.value})} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label">Grasa Total (%)</label>
                   <input required type="number" step="0.1" className="premium-input" value={measureForm.grasa} onChange={e => setMeasureForm({...measureForm, grasa: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="premium-label">Circunferencia Cinta (cm)</label>
                <input required type="number" step="0.1" className="premium-input" value={measureForm.cintura} onChange={e => setMeasureForm({...measureForm, cintura: e.target.value})} />
              </div>

              <div>
                <label className="premium-label">Diagnóstico / Apercibimiento Nutricional</label>
                <textarea className="premium-input" rows="3" value={measureForm.notas} onChange={e => setMeasureForm({...measureForm, notas: e.target.value})} placeholder="Describa el apego al plan dietético..."></textarea>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowMeasureModal(false)}>Cancelar</button>
                <button type="submit" className="btn-primary">Anexar a Expediente</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
