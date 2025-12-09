import React from 'react';
import { ViewState } from '../types';
import { LayoutDashboard, Calendar, Users, Wand2, Menu, X } from 'lucide-react';

interface LayoutProps {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, setCurrentView, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { view: ViewState.DASHBOARD, label: 'Panel Principal', icon: LayoutDashboard },
    { view: ViewState.CALENDAR, label: 'Calendario', icon: Calendar },
    { view: ViewState.REFEREES, label: 'Gestión Arbitral', icon: Users },
    { view: ViewState.ASSIGNMENTS, label: 'Asignación Inteligente', icon: Wand2 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-blue-900 text-white p-4 flex justify-between items-center sticky top-0 z-20 shadow-md">
        <h1 className="font-bold text-lg">FBN / BIF</h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <nav className={`
        fixed md:sticky md:top-0 h-screen z-10 w-64 bg-blue-900 text-slate-100 flex flex-col transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-blue-800">
          <h1 className="text-2xl font-bold tracking-tight">FBN / BIF</h1>
          <p className="text-xs text-blue-300 mt-1">Federación Bizkaina de Natación</p>
        </div>

        <div className="flex-1 py-6">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.view;
              return (
                <li key={item.view}>
                  <button
                    onClick={() => {
                      setCurrentView(item.view);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center px-6 py-3 text-left transition-colors
                      ${isActive ? 'bg-blue-800 text-white border-r-4 border-cyan-400' : 'text-blue-200 hover:bg-blue-800 hover:text-white'}
                    `}
                  >
                    <Icon size={20} className="mr-3" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-6 border-t border-blue-800">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold text-xs">
               AD
             </div>
             <div>
               <p className="text-sm font-medium">Admin</p>
               <p className="text-xs text-blue-300">Secretaría Técnica</p>
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;