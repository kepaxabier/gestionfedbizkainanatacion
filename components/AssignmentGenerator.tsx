import React, { useState } from 'react';
import { Event, Referee, AssignmentResult } from '../types';
import { generateSmartAssignments } from '../services/geminiService';
import { BrainCircuit, Loader2, Save, FileText, CheckCircle2, Info } from 'lucide-react';

interface AssignmentGeneratorProps {
  events: Event[];
  referees: Referee[];
}

const AssignmentGenerator: React.FC<AssignmentGeneratorProps> = ({ events, referees }) => {
  const [loading, setLoading] = useState(false);
  const [assignments, setAssignments] = useState<AssignmentResult[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setAssignments(null);
    try {
      // Filter only scheduled events for logic
      const pendingEvents = events.filter(e => e.status === 'Scheduled');
      const result = await generateSmartAssignments(pendingEvents, referees);
      
      if (result && result.assignments) {
        setAssignments(result.assignments);
      } else {
        setError("No se pudieron generar asignaciones. Inténtalo de nuevo.");
      }
    } catch (err) {
      setError("Error al conectar con el servicio de IA.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <BrainCircuit size={150} />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Algoritmo de Asignación Inteligente</h2>
          <p className="text-blue-100 mb-6 text-lg">
            Utiliza inteligencia artificial para generar cuadrantes de árbitros optimizados.
            El sistema tendrá en cuenta:
          </p>
          <ul className="space-y-2 mb-8 text-blue-200">
            <li className="flex items-center gap-2"><CheckCircle2 size={18} className="text-cyan-400"/> Compatibilidad de disciplinas</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={18} className="text-cyan-400"/> Puntuaciones de penalización (Penalty Score)</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={18} className="text-cyan-400"/> Disponibilidad y rotación justa</li>
          </ul>
          
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-cyan-500/30 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                <span>Analizando datos...</span>
              </>
            ) : (
              <>
                <BrainCircuit size={20} />
                <span>Generar Propuesta de Asignación</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-red-700">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      )}

      {assignments && (
        <div className="animate-fade-in-up">
          <div className="flex justify-between items-center mb-4">
             <h3 className="text-xl font-bold text-slate-800">Propuesta Generada</h3>
             <button className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800">
               <Save size={16} /> Guardar Cambios
             </button>
          </div>
          
          <div className="grid gap-6">
            {assignments.map((assignment, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center rounded-t-xl">
                  <h4 className="font-bold text-slate-800">{assignment.eventTitle}</h4>
                  <span className="text-xs font-mono text-slate-400">{assignment.eventId}</span>
                </div>
                
                <div className="p-6">
                  {assignment.notes && (
                     <div className="mb-4 text-sm bg-yellow-50 text-yellow-800 p-3 rounded-lg border border-yellow-100 flex gap-2">
                       <FileText size={16} className="mt-0.5 shrink-0" />
                       {assignment.notes}
                     </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    {/* Visual summary of referees (Avatars) */}
                    <div className="flex -space-x-3 overflow-hidden p-1">
                       {assignment.assignedReferees.slice(0, 5).map((ref, i) => (
                         <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600 relative z-0 hover:z-10 transition-all hover:scale-110 cursor-default" title={ref.name}>
                            {ref.name.charAt(0)}
                         </div>
                       ))}
                       {assignment.assignedReferees.length > 5 && (
                         <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500 relative z-0">
                           +{assignment.assignedReferees.length - 5}
                         </div>
                       )}
                    </div>

                    {/* New Verification Button with Tooltip */}
                    <div className="relative group">
                      <button className="flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors">
                        <CheckCircle2 size={18} />
                        Verificar asignaciones
                      </button>
                      
                      {/* Tooltip */}
                      <div className="absolute right-0 bottom-full mb-3 w-80 p-4 bg-slate-900 text-white rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none transform translate-y-2 group-hover:translate-y-0">
                        <h6 className="font-bold text-blue-300 mb-3 border-b border-slate-700 pb-2 text-xs uppercase flex items-center gap-2">
                          <Info size={14}/>
                          Detalle del Equipo Arbitral
                        </h6>
                        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                          {assignment.assignedReferees.map((ref, rIdx) => (
                            <div key={rIdx} className="text-sm">
                              <div className="flex items-center justify-between">
                                <span className="font-semibold text-white">{ref.name}</span>
                              </div>
                              <p className="text-xs text-slate-300 mt-1 leading-relaxed bg-slate-800/50 p-2 rounded border border-slate-700">{ref.reason}</p>
                            </div>
                          ))}
                        </div>
                        <div className="absolute right-8 -bottom-1 w-3 h-3 bg-slate-900 transform rotate-45"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentGenerator;