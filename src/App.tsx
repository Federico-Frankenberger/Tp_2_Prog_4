import { useState } from 'react';
import { Formulario } from './Formulario';
import type { Participante } from './types';


function App() {
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroModalidad, setFiltroModalidad] = useState('Todas');
  const [filtroNivel, setFiltroNivel] = useState('Todos');

  
  const participantesFiltrados = participantes.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideModalidad = filtroModalidad === 'Todas' || p.modalidad === filtroModalidad;
    const coincideNivel = filtroNivel === 'Todos' || p.nivel === filtroNivel;
    return coincideNombre && coincideModalidad && coincideNivel;
  });

  
  const getBorderColor = (nivel: string) => {
    if (nivel === 'Avanzado') return 'border-red-500';
    if (nivel === 'Intermedio') return 'border-yellow-500';
    return 'border-green-500'; 
  };

  return (
    <div className="max-w-6xl mx-auto p-6"> 
      <h1 className="text-3xl font-bold text-center mb-6">UTN - Registro de Eventos</h1>
      
      
      <Formulario onAgregar={(p) => setParticipantes([...participantes, p])} />

      
      <div className="mb-6 bg-blue-50 p-4 rounded shadow-sm">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex flex-wrap gap-2 flex-1">
            <input 
              type="text" 
              placeholder="Buscar por nombre..." 
              className="border p-2 rounded w-full md:w-64" 
              onChange={e => setBusqueda(e.target.value)} 
            />
            <select 
              className="border p-2 rounded"
              onChange={e => setFiltroModalidad(e.target.value)}
            >
              <option value="Todas">Todas las modalidades</option>
              <option value="Presencial">Presencial</option>
              <option value="Virtual">Virtual</option>
              <option value="Híbrido">Híbrido</option>
            </select>
            <select 
              className="border p-2 rounded"
              onChange={e => setFiltroNivel(e.target.value)}
            >
              <option value="Todos">Todos los niveles</option>
              <option value="Principiante">Principiante</option>
              <option value="Intermedio">Intermedio</option>
              <option value="Avanzado">Avanzado</option>
            </select>
          </div>
          <p className="font-bold text-blue-800">Participantes registrados: {participantes.length}</p> 
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"> 
        {participantesFiltrados.map(p => (
          <div key={p.id} className={`bg-white p-4 rounded shadow hover:shadow-lg transition border-l-4 ${getBorderColor(p.nivel)}`}>
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-lg">{p.nombre}</h3>
              <span className="text-xs font-semibold px-2 py-1 bg-gray-100 rounded">{p.nivel}</span>
            </div>
            <p className="text-sm text-gray-600">{p.pais} • {p.modalidad}</p>
            
            <div className="mt-3">
              <p className="text-xs font-bold text-gray-500 uppercase">Tecnologías:</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {p.tecnologias.map(t => (
                  <span key={t} className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            
            <button 
              onClick={() => setParticipantes(participantes.filter(x => x.id !== p.id))} 
              className="mt-4 w-full text-center py-1 text-red-500 text-xs border border-red-200 rounded hover:bg-red-50 transition"
            >
              Eliminar Participante
            </button> 
          </div>
        ))}
      </div>
      {participantesFiltrados.length === 0 && (
        <p className="text-center text-gray-400 mt-10">No se encontraron participantes.</p>
      )}
    </div>
  );
}

export default App;