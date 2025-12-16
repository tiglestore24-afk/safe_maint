import React, { useState } from 'react';
import { OMItem, ScheduleItem } from '../types';
import { CheckCircleIcon, ClockIcon, MapPinIcon, UserIcon } from '@heroicons/react/24/outline';

// --- Schedule Component ---
export const ProgramacaoView = () => {
  const schedule: ScheduleItem[] = [
    { id: '1', time: '08:00', task: 'Vistoria Técnica - Shopping Center', location: 'Centro', technician: 'Eng. Carlos' },
    { id: '2', time: '10:30', task: 'Aprovação de Projetos', location: 'Escritório', technician: 'Eng. Ana' },
    { id: '3', time: '14:00', task: 'Manutenção Preventiva - Subestação', location: 'Zona Industrial', technician: 'Tec. João' },
    { id: '4', time: '16:30', task: 'Reunião com Cliente', location: 'Remoto', technician: 'Eng. Carlos' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
        <h3 className="font-semibold text-slate-700">Agenda do Dia: {new Date().toLocaleDateString('pt-BR')}</h3>
        <button className="text-blue-600 text-sm font-medium hover:underline">+ Adicionar Evento</button>
      </div>
      <div className="divide-y divide-slate-100">
        {schedule.map((item) => (
          <div key={item.id} className="p-6 hover:bg-slate-50 transition flex items-start gap-4">
            <div className="flex flex-col items-center min-w-[60px]">
              <span className="text-lg font-bold text-slate-700">{item.time}</span>
              <div className="h-full w-0.5 bg-slate-200 mt-2"></div>
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-medium text-slate-900">{item.task}</h4>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500">
                <span className="flex items-center gap-1"><MapPinIcon className="w-4 h-4" /> {item.location}</span>
                <span className="flex items-center gap-1"><UserIcon className="w-4 h-4" /> {item.technician}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- OM (Order of Maintenance) Component ---
export const OmView = () => {
  const [oms] = useState<OMItem[]>([
    { id: 'OM-2023-001', title: 'Troca de Disjuntores QGBT', priority: 'Alta', status: 'Em Andamento', date: '2023-10-25' },
    { id: 'OM-2023-002', title: 'Laudo SPDA', priority: 'Média', status: 'Pendente', date: '2023-10-26' },
    { id: 'OM-2023-003', title: 'Instalação de AC - Sala Server', priority: 'Baixa', status: 'Concluído', date: '2023-10-20' },
    { id: 'OM-2023-004', title: 'Reparo Hidráulico Vestiário', priority: 'Alta', status: 'Pendente', date: '2023-10-27' },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Concluído': return 'bg-green-100 text-green-700 border-green-200';
      case 'Em Andamento': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Alta': return 'text-red-600 font-bold';
      case 'Média': return 'text-orange-500';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Buscar OM..." 
            className="border border-slate-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-64"
          />
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
          + Nova OM
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {oms.map((om) => (
          <div key={om.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-1 rounded">{om.id}</span>
              <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(om.status)}`}>
                {om.status}
              </span>
            </div>
            <h4 className="font-semibold text-slate-800 mb-2">{om.title}</h4>
            
            <div className="flex justify-between items-center mt-4 text-sm">
              <div className="flex items-center gap-1 text-slate-500">
                <ClockIcon className="w-4 h-4" />
                <span>{new Date(om.date).toLocaleDateString('pt-BR')}</span>
              </div>
              <span className={getPriorityColor(om.priority)}>{om.priority}</span>
            </div>
            
            <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Ver Detalhes &rarr;</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};