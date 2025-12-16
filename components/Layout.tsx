import React, { useState } from 'react';
import { ViewState } from '../types';
import { 
  ClipboardDocumentCheckIcon, 
  ExclamationTriangleIcon, 
  CalendarDaysIcon, 
  WrenchScrewdriverIcon, 
  ChartBarIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

interface LayoutProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

const NavItem = ({ 
  view, 
  current, 
  onClick, 
  icon: Icon 
}: { 
  view: ViewState; 
  current: ViewState; 
  onClick: (v: ViewState) => void; 
  icon: any 
}) => {
  const isActive = view === current;
  return (
    <button
      onClick={() => onClick(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors duration-200 rounded-lg mb-1
        ${isActive 
          ? 'bg-blue-600 text-white shadow-md' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
        }`}
    >
      <Icon className="w-5 h-5" />
      <span>{view}</span>
    </button>
  );
};

export const Layout: React.FC<LayoutProps> = ({ currentView, onNavigate, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-slate-900 text-white z-50 flex items-center justify-between p-4 shadow-md">
        <h1 className="font-bold text-xl tracking-tight">ART Manager</h1>
        <button onClick={toggleMenu}>
          {isMobileMenuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="p-6 border-b border-slate-800 hidden md:block">
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
            ART Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">Gestão Técnica Inteligente</p>
        </div>

        <nav className="p-4 mt-16 md:mt-4">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Menu Principal</p>
          <NavItem view={ViewState.ART_EMERGENCIAL} current={currentView} onClick={onNavigate} icon={ExclamationTriangleIcon} />
          <NavItem view={ViewState.ART_ATIVIDADE} current={currentView} onClick={onNavigate} icon={ClipboardDocumentCheckIcon} />
          
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">Operacional</p>
          <NavItem view={ViewState.PROGRAMACAO} current={currentView} onClick={onNavigate} icon={CalendarDaysIcon} />
          <NavItem view={ViewState.OM} current={currentView} onClick={onNavigate} icon={WrenchScrewdriverIcon} />
          
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">Gestão</p>
          <NavItem view={ViewState.RELATORIO} current={currentView} onClick={onNavigate} icon={ChartBarIcon} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 pt-20 md:pt-8 scroll-smooth">
        <div className="max-w-6xl mx-auto">
          <header className="mb-8">
            <h2 className="text-3xl font-bold text-slate-800">{currentView}</h2>
            <p className="text-slate-500 mt-1">
              {currentView === ViewState.ART_EMERGENCIAL && 'Registro prioritário de responsabilidade técnica.'}
              {currentView === ViewState.ART_ATIVIDADE && 'Cadastro padrão de atividades de engenharia.'}
              {currentView === ViewState.PROGRAMACAO && 'Agenda da equipe técnica e prazos.'}
              {currentView === ViewState.OM && 'Gestão de Ordens de Manutenção.'}
              {currentView === ViewState.RELATORIO && 'Indicadores de performance e análise IA.'}
            </p>
          </header>
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};