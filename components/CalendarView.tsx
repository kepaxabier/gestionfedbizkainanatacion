import React, { useState } from 'react';
import { Event, Discipline } from '../types';
import { Filter, MapPin, Users, Calendar as CalendarIcon, Tag } from 'lucide-react';

interface CalendarViewProps {
  events: Event[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ events }) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('All');

  const filteredEvents = selectedDiscipline === 'All'
    ? events
    : events.filter(e => e.discipline === selectedDiscipline);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Calendario de Competiciones</h2>
        
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-slate-200 shadow-sm">
          <Filter size={18} className="text-slate-400 ml-2" />
          <select 
            className="bg-transparent border-none text-sm focus:ring-0 text-slate-700 outline-none"
            value={selectedDiscipline}
            onChange={(e) => setSelectedDiscipline(e.target.value)}
          >
            <option value="All">Todas las Disciplinas</option>
            {Object.values(Discipline).map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredEvents.map(event => (
          <div key={event.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col md:flex-row gap-4 justify-between group">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold
                  ${event.discipline === Discipline.WATERPOLO ? 'bg-orange-100 text-orange-700' : 
                    event.discipline === Discipline.SWIMMING ? 'bg-blue-100 text-blue-700' :
                    event.discipline === Discipline.SYNCHRO ? 'bg-purple-100 text-purple-700' :
                    'bg-slate-100 text-slate-700'}
                `}>
                  {event.discipline}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border
                   ${event.status === 'Scheduled' ? 'bg-white border-slate-200 text-slate-500' : ''}
                `}>
                  {event.status === 'Scheduled' ? 'Programado' : event.status}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                {event.title}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 mt-3 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CalendarIcon size={16} className="text-slate-400" />
                  <span>{new Date(event.date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-slate-400" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag size={16} className="text-slate-400" />
                  <span>Categoría: {event.category}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-end justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6 min-w-[150px]">
               <div className="flex items-center gap-2 mb-2">
                 <Users size={18} className="text-slate-400" />
                 <span className="text-sm font-medium text-slate-700">Árbitros</span>
               </div>
               <div className="text-right">
                  <span className="text-2xl font-bold text-slate-800">{event.assignedReferees.length}</span>
                  <span className="text-sm text-slate-400 mx-1">/</span>
                  <span className="text-sm text-slate-500">{event.requiredReferees}</span>
               </div>
               {event.assignedReferees.length < event.requiredReferees && (
                 <span className="text-xs text-amber-600 mt-1 font-medium bg-amber-50 px-2 py-1 rounded">Incompleto</span>
               )}
            </div>
          </div>
        ))}
        
        {filteredEvents.length === 0 && (
           <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
             <p className="text-slate-500">No hay eventos para esta disciplina.</p>
           </div>
        )}
      </div>
    </div>
  );
};

export default CalendarView;