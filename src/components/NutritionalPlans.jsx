import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as PieTooltip } from 'recharts';
import { useDatabase } from '../context/DatabaseContext';

const MACRO_COLORS = ['#ff6b6b', '#fca311', '#06b2c2'];
const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export default function NutritionalPlans() {
  const { meals, addMeal } = useDatabase();
  const [activeDay, setActiveDay] = useState('Lunes');
  
  const [showModal, setShowModal] = useState(false);
  const [mealForm, setMealForm] = useState({ comida: 'Desayuno', desc: '', porcion: '', prote: '', carbo: '', grasa: '' });

  const mealsToday = meals.filter(m => m.dia === activeDay);

  const totalProte = mealsToday.reduce((acc, m) => acc + (parseFloat(m.prote) || 0), 0);
  const totalCarbo = mealsToday.reduce((acc, m) => acc + (parseFloat(m.carbo) || 0), 0);
  const totalGrasa = mealsToday.reduce((acc, m) => acc + (parseFloat(m.grasa) || 0), 0);

  const kcalProte = totalProte * 4;
  const kcalCarbo = totalCarbo * 4;
  const kcalGrasa = totalGrasa * 9;
  const totalKcal = kcalProte + kcalCarbo + kcalGrasa;

  const macrosData = [
    { name: 'Proteínas', value: totalProte, kcal: kcalProte, colorIndex: 0 },
    { name: 'Carbohidratos', value: totalCarbo, kcal: kcalCarbo, colorIndex: 1 },
    { name: 'Grasas', value: totalGrasa, kcal: kcalGrasa, colorIndex: 2 }
  ].filter(m => m.value > 0); 

  const dataToRender = macrosData.length > 0 ? macrosData : [{ name: 'Registro Vacío', kcal: 1, colorIndex: -1 }];

  const handleSubmit = (e) => {
    e.preventDefault();
    addMeal({
      dia: activeDay,
      comida: mealForm.comida,
      desc: mealForm.desc,
      porcion: mealForm.porcion,
      prote: parseFloat(mealForm.prote),
      carbo: parseFloat(mealForm.carbo),
      grasa: parseFloat(mealForm.grasa),
      kcal: (parseFloat(mealForm.prote)*4) + (parseFloat(mealForm.carbo)*4) + (parseFloat(mealForm.grasa)*9)
    });
    setShowModal(false);
    setMealForm({ comida: mealForm.comida, desc: '', porcion: '', prote: '', carbo: '', grasa: '' });
  };

  return (
    <div className="flex-col animate-entrance">
      
      {/* Banner Principal con Imagen Fotográfica */}
      <div style={{ position: 'relative', width: '100%', height: '180px', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', marginBottom: '8px', boxShadow: 'var(--shadow-sm)' }}>
         <img 
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80" 
            alt="Ingredientes Frescos y Dietas"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
         />
         <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(4, 139, 153, 0.9) 10%, rgba(4, 139, 153, 0.4) 60%, transparent 100%)' }} />
         
         <div style={{ position: 'absolute', top: '50%', left: '32px', transform: 'translateY(-50%)', color: 'white' }}>
            <h1 style={{ fontSize: '2.2rem', margin: 0, fontWeight: 800, textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>Planes Nutricionales</h1>
            <p style={{ margin: '8px 0 0 0', fontWeight: 500, fontSize: '1rem', opacity: 0.9 }}>Generador y cuantificador de regímenes dietéticos.</p>
         </div>
      </div>

      <div className="desktop-grid-2" style={{ gridTemplateColumns: 'minmax(300px, 2.5fr) minmax(250px, 1fr)', marginTop: '16px' }}>
        
        {/* Left Side: Weekly Menu */}
        <div className="premium-panel" style={{ flex: 1, marginBottom: 0 }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
            <h2 className="premium-title" style={{ margin: 0, fontSize: '1.25rem' }}>Estructuración Diaria</h2>
            <button className="btn-primary" onClick={() => setShowModal(true)}>+ Añadir Tiempo Comida</button>
          </div>

          <div className="tabs-nav">
             {days.map(d => (
               <button 
                 key={d} 
                 className={`tab-btn ${activeDay === d ? 'active' : ''}`}
                 onClick={() => setActiveDay(d)}
               >
                 {d}
               </button>
             ))}
          </div>

          <div className="table-responsive">
            <table className="premium-table">
              <thead>
                <tr>
                  <th>Fase Diaria</th>
                  <th>Componente Alimenticio</th>
                  <th>Prescripción (Porción)</th>
                  <th>Macros (G/C/P)</th>
                </tr>
              </thead>
              <tbody>
                {mealsToday.map(m => (
                  <tr key={m.id}>
                    <td><strong>{m.comida}</strong></td>
                    <td>{m.desc}</td>
                    <td>{m.porcion}</td>
                    <td>
                      <div className="premium-label" style={{fontSize: '0.65rem', whiteSpace: 'nowrap'}}>
                        <span style={{color: MACRO_COLORS[2]}}>G:{m.grasa}</span> | 
                        <span style={{color: MACRO_COLORS[1]}}> C:{m.carbo}</span> | 
                        <span style={{color: MACRO_COLORS[0]}}> P:{m.prote}</span>
                      </div>
                    </td>
                  </tr>
                ))}
                {mealsToday.length === 0 && (
                  <tr>
                    <td colSpan="4" style={{textAlign: 'center', padding: '40px 20px'}}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--brand-gray)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{opacity: 0.5, marginBottom: '16px'}}>
                        <line x1="18" y1="2" x2="22" y2="6"></line>
                        <path d="M7.5 20.5 19 9l-4-4L3.5 16.5 2 22z"></path>
                      </svg>
                      <div style={{ color: 'var(--gray-dark)', fontWeight: 600, fontSize: '1.1rem' }}>Ficha del {activeDay} en blanco</div>
                      <div style={{ color: 'var(--gray-medium)', fontSize: '0.9rem', marginTop: '4px' }}>Comienza a estructurar asignaciones calóricas.</div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Macros Calculator */}
        <div className="premium-panel" style={{ marginBottom: 0, alignSelf: 'start', position: 'sticky', top: '24px' }}>
          <h2 className="premium-title" style={{ fontSize: '1.25rem' }}>Matriz Calórica Diaria</h2>
          
          <div style={{ height: '200px', width: '100%', position: 'relative', marginTop: '16px' }}>
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={dataToRender}
                   innerRadius={55}
                   outerRadius={85}
                   paddingAngle={4}
                   dataKey="kcal"
                   stroke="none"
                   isAnimationActive={true}
                 >
                   {dataToRender.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.colorIndex === -1 ? '#f0f4f5' : MACRO_COLORS[entry.colorIndex]} style={{ outline: 'none' }} />
                   ))}
                 </Pie>
                 {macrosData.length > 0 && <PieTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-md)' }} />}
               </PieChart>
             </ResponsiveContainer>
             <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <strong style={{ fontSize: '1.5rem', color: totalKcal === 0 ? 'var(--brand-gray)' : 'var(--gray-dark)'}}>
                   {totalKcal === 0 ? '--' : totalKcal}
                </strong>
                <br /><small className="premium-label">KCAL</small>
             </div>
          </div>

          <div style={{ marginTop: '32px' }} className="flex-col">
             {macrosData.map(m => (
               <div key={m.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', backgroundColor: 'var(--gray-bg)', borderRadius: '8px', transition: 'transform 0.2s' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(4px)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '4px', backgroundColor: MACRO_COLORS[m.colorIndex] }} />
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{m.name}</span>
                  </div>
                  <strong style={{ color: 'var(--gray-dark)' }}>{m.value}g</strong>
               </div>
             ))}
             {macrosData.length === 0 && (
                <div style={{textAlign: 'center', color: 'var(--brand-gray)', fontSize: '0.85rem'}}>Sin datos procesables. Ingresa alimentos para ver desglose.</div>
             )}
          </div>
        </div>
      </div>

      {/* Modal - Añadir Comida */}
      {showModal && (
        <div className="premium-modal-overlay">
          <div className="premium-modal">
            <h2 className="premium-title">Ingreso Nutricional | {activeDay}</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="premium-label">Tiempo/Asignación</label>
                <select required className="premium-input" value={mealForm.comida} onChange={e => setMealForm({...mealForm, comida: e.target.value})}>
                  <option value="Desayuno">Desayuno</option>
                  <option value="Colación 1">Primera Colación</option>
                  <option value="Comida">Comida Princpial</option>
                  <option value="Colación 2">Segunda Colación</option>
                  <option value="Cena">Cena</option>
                </select>
              </div>

              <div>
                 <label className="premium-label">Componente / Patrón alimentario</label>
                 <input required type="text" className="premium-input" placeholder="Ej. Tazón de avena proteica..." value={mealForm.desc} onChange={e => setMealForm({...mealForm, desc: e.target.value})} />
              </div>

              <div>
                 <label className="premium-label">Cantidades (Mililitros, Tazas, Gramos)</label>
                 <input required type="text" className="premium-input" placeholder="Ej. 1/2 taza + 250 ml agua..." value={mealForm.porcion} onChange={e => setMealForm({...mealForm, porcion: e.target.value})} />
              </div>
              
              <hr style={{ borderTop: '1px solid #f0f4f5', borderBottom: 'none', margin: '4px 0' }} />
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label" style={{color: MACRO_COLORS[0]}}>Pr (g)</label>
                   <input required type="number" step="0.1" className="premium-input" value={mealForm.prote} onChange={e => setMealForm({...mealForm, prote: e.target.value})} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label" style={{color: MACRO_COLORS[1]}}>Cb (g)</label>
                   <input required type="number" step="0.1" className="premium-input" value={mealForm.carbo} onChange={e => setMealForm({...mealForm, carbo: e.target.value})} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <label className="premium-label" style={{color: MACRO_COLORS[2]}}>Gr (g)</label>
                   <input required type="number" step="0.1" className="premium-input" value={mealForm.grasa} onChange={e => setMealForm({...mealForm, grasa: e.target.value})} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancelar</button>
                <button type="submit" className="btn-primary">Registrar Formulación</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
