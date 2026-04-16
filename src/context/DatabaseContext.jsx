import React, { createContext, useState, useContext } from 'react';

const DatabaseContext = createContext();

export function useDatabase() {
  return useContext(DatabaseContext);
}

// Datos semilla
const initialPatients = [
  { id: '1', nombre: 'Ana García', edad: 28, talla: 165, peso_inicial: 75.2, meta_peso: 65.0, enfoque: 'Pérdida de grasa' },
  { id: '2', nombre: 'Carlos Ruiz', edad: 35, talla: 178, peso_inicial: 90.5, meta_peso: 80.0, enfoque: 'Masa Muscular' },
];

const initialAppts = [
  { id: '1', id_paciente: '1', fecha: '2026-04-16', hora: '10:00', motivo: 'Revisión Mensual', estado: 'Pendiente' },
  { id: '2', id_paciente: '2', fecha: '2026-04-16', hora: '12:30', motivo: 'Entrega de Plan', estado: 'Confirmada' },
];

const initialProgress = {
  '1': [
    { id: 'm1', fecha: '2026-01-01', peso: 75.2, grasa: 28.5, cintura: 78, notas: 'Inicia tratamiento.' },
    { id: 'm2', fecha: '2026-02-01', peso: 72.8, grasa: 27.0, cintura: 76, notas: '' },
    { id: 'm3', fecha: '2026-03-01', peso: 70.1, grasa: 25.5, cintura: 74, notas: 'Buena reacción al plan.' },
    { id: 'm4', fecha: '2026-04-01', peso: 69.0, grasa: 24.2, cintura: 72, notas: 'Ajustamos macros.' },
  ]
};

const initialMeals = [
  { id: 'c1', dia: 'Lunes', comida: 'Desayuno', desc: 'Huevos revueltos c/ espinaca', porcion: '2 pzas + 1 taza', prote: 14, carbo: 2, grasa: 10, kcal: 154 },
];

export function DatabaseProvider({ children }) {
  const [patients, setPatients] = useState(initialPatients);
  const [appointments, setAppointments] = useState(initialAppts);
  const [progress, setProgress] = useState(initialProgress);
  const [meals, setMeals] = useState(initialMeals);

  // Funciones Nutricionales Auxiliares
  const calcIMC = (peso, talla_cm) => {
    if (!peso || !talla_cm) return 0;
    const m = talla_cm / 100;
    return (peso / (m * m)).toFixed(2);
  };

  // CRUD Pacientes
  const addPatient = (p) => {
    const newId = Date.now().toString();
    setPatients([...patients, { ...p, id: newId }]);
  };

  // CRUD Citas
  const addAppointment = (a) => {
    const newId = Date.now().toString();
    setAppointments([...appointments, { ...a, id: newId }]);
  };

  // CRUD Progreso (Mediciones del Expediente)
  const addMeasurement = (id_paciente, m) => {
    const newId = Date.now().toString();
    const currentProg = progress[id_paciente] || [];
    setProgress({
      ...progress,
      [id_paciente]: [...currentProg, { ...m, id: newId }]
    });
  };

  // CRUD Comidas
  const addMeal = (m) => {
    const newId = Date.now().toString();
    setMeals([...meals, { ...m, id: newId }]);
  };

  return (
    <DatabaseContext.Provider value={{
      patients, addPatient,
      appointments, addAppointment,
      progress, addMeasurement,
      meals, addMeal,
      calcIMC
    }}>
      {children}
    </DatabaseContext.Provider>
  );
}
