import { useState } from 'react';
import type { Participante } from './types';

interface Props { onAgregar: (p: Participante) => void; }

export const Formulario = ({ onAgregar }: Props) => {
  const estadoInicial = { 
    nombre: '', email: '', edad: 0, 
    pais: 'Argentina', modalidad: 'Presencial', 
    nivel: 'Principiante', acepta: false 
  };

  const [datos, setDatos] = useState(estadoInicial);
  const [techs, setTechs] = useState<string[]>([]);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    
    
    if (!datos.acepta) return alert("Debes aceptar los términos");

    onAgregar({ 
      ...datos, 
      id: Date.now(), 
      tecnologias: techs, 
      aceptaTerminos: datos.acepta 
    });

    
    setDatos(estadoInicial); 
    setTechs([]);           
  };

  return (
    <section className="bg-white p-6 rounded shadow-md mb-10 border">
      <h2 className="text-xl font-bold mb-4 border-b pb-2">Registro de Participantes</h2>
      <form onSubmit={enviar} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Nombre</label>
          <input 
            type="text" 
            placeholder="Juan Perez" 
            required 
            className="border p-2 rounded focus:ring-2 focus:ring-blue-300 outline-none"
            value={datos.nombre} 
            onChange={e => setDatos({...datos, nombre: e.target.value})} 
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Email</label>
          <input 
            type="email" 
            placeholder="juan@mail.com" 
            required 
            className="border p-2 rounded focus:ring-2 focus:ring-blue-300 outline-none"
            value={datos.email}
            onChange={e => setDatos({...datos, email: e.target.value})} 
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Edad</label>
          <input 
            type="number" 
            required 
            className="border p-2 rounded focus:ring-2 focus:ring-blue-300 outline-none"
            value={datos.edad || ''} 
            onChange={e => setDatos({...datos, edad: Number(e.target.value)})} 
          />
        </div>
        
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">País</label>
          <select 
            className="border p-2 rounded focus:ring-2 focus:ring-blue-300 outline-none" 
            value={datos.pais}
            onChange={e => setDatos({...datos, pais: e.target.value})}
          >
            {['Argentina', 'Chile', 'Uruguay', 'México', 'España'].map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Modalidad</label>
          <div className="flex gap-4 p-2 border rounded">
            {['Presencial', 'Virtual', 'Híbrido'].map(m => (
              <label key={m} className="flex items-center gap-1 cursor-pointer">
                <input 
                  type="radio" 
                  name="mod" 
                  checked={datos.modalidad === m} 
                  onChange={() => setDatos({...datos, modalidad: m})} 
                /> {m}
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Nivel de Experiencia</label>
          <select 
            className="border p-2 rounded focus:ring-2 focus:ring-blue-300 outline-none" 
            value={datos.nivel}
            onChange={e => setDatos({...datos, nivel: e.target.value})}
          >
            {['Principiante', 'Intermedio', 'Avanzado'].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="text-sm font-medium mb-1 block">Tecnologías Conocidas</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 bg-gray-50 p-3 rounded border">
            {['React', 'Angular', 'Vue', 'Node', 'Python', 'Java'].map(t => (
              <label key={t} className="flex items-center gap-2 text-sm cursor-pointer hover:text-blue-600">
                <input 
                  type="checkbox" 
                  checked={techs.includes(t)} 
                  onChange={(e) => e.target.checked ? setTechs([...techs, t]) : setTechs(techs.filter(x => x !== t))} 
                /> {t}
              </label>
            ))}
          </div>
        </div>

        <label className="md:col-span-2 flex items-center gap-2 text-xs py-2">
          <input 
            type="checkbox" 
            required 
            checked={datos.acepta}
            onChange={e => setDatos({...datos, acepta: e.target.checked})} 
          /> Acepto los términos y condiciones del evento 
        </label>

        <button type="submit" className="md:col-span-2 bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700 transition-colors shadow-md">
          Registrar Participante
        </button>
      </form>
    </section>
  );
};