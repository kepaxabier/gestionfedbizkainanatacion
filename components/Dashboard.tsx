import React from 'react';
import { Event, Referee } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertCircle, Calendar, CheckCircle, Wallet } from 'lucide-react';

interface DashboardProps {
  events: Event[];
  referees: Referee[];
}

const Dashboard: React.FC<DashboardProps> = ({ events, referees }) => {
  // Stats calculation
  const totalDebt = referees.reduce((acc, curr) => acc + curr.pendingPayments, 0);
  const activeReferees = referees.filter(r => r.status === 'Active').length;
  const upcomingEvents = events.filter(e => e.status === 'Scheduled').length;
  const penalizedReferees = referees.filter(r => r.penaltyScore > 0).length;

  // Chart Data
  const eventsByDiscipline = events.reduce((acc, curr) => {
    acc[curr.discipline] = (acc[curr.discipline] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const barData = Object.entries(eventsByDiscipline).map(([name, value]) => ({ name, value }));
  
  const statusData = [
    { name: 'Activos', value: activeReferees },
    { name: 'Con Penalización', value: penalizedReferees },
    { name: 'Inactivos', value: referees.length - activeReferees }
  ];

  const COLORS = ['#0891b2', '#f59e0b', '#94a3b8'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Panel General</h2>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Próximos Eventos</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{upcomingEvents}</h3>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Calendar size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Árbitros Activos</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{activeReferees}</h3>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Penalizaciones</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{penalizedReferees}</h3>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <AlertCircle size={20} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Deuda Pendiente</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{totalDebt.toFixed(2)} €</h3>
          </div>
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <Wallet size={20} />
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Eventos por Disciplina</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} interval={0} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Estado del Comité de Árbitros</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {statusData.map((entry, index) => (
              <div key={index} className="flex items-center text-xs text-slate-500">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index] }}></div>
                {entry.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;