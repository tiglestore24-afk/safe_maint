import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { analyzeReportData } from '../services/geminiService';
import { LightBulbIcon } from '@heroicons/react/24/solid';

const dataBar = [
  { name: 'Jan', OMs: 40 },
  { name: 'Fev', OMs: 30 },
  { name: 'Mar', OMs: 20 },
  { name: 'Abr', OMs: 27 },
  { name: 'Mai', OMs: 18 },
  { name: 'Jun', OMs: 23 },
  { name: 'Jul', OMs: 34 },
];

const dataPie = [
  { name: 'Concluído', value: 400 },
  { name: 'Pendente', value: 300 },
  { name: 'Cancelado', value: 50 },
];

const COLORS = ['#10B981', '#F59E0B', '#EF4444'];

export const RelatorioView = () => {
  const [analysis, setAnalysis] = useState<string>('Carregando análise inteligente...');

  useEffect(() => {
    // Simulate fetching live data then asking Gemini
    const fetchAnalysis = async () => {
      const result = await analyzeReportData(12, 45, 3);
      setAnalysis(result);
    };
    fetchAnalysis();
  }, []);

  return (
    <div className="space-y-6">
      {/* AI Insight Banner */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl p-6 text-white shadow-lg flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="bg-white/20 p-3 rounded-full">
          <LightBulbIcon className="w-6 h-6 text-yellow-300" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg mb-1">Insight da Inteligência Artificial</h3>
          <p className="text-violet-100 text-sm leading-relaxed">{analysis}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Volume de OMs (Semestral)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataBar}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  cursor={{fill: '#f1f5f9'}}
                />
                <Bar dataKey="OMs" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Status Geral</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataPie}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataPie.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col gap-2 text-sm ml-4">
               {dataPie.map((entry, index) => (
                 <div key={entry.name} className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index]}}></div>
                   <span className="text-slate-600">{entry.name}: {entry.value}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">Total ARTs Emitidas</p>
          <p className="text-2xl font-bold text-slate-800">124</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">Média de Atendimento</p>
          <p className="text-2xl font-bold text-slate-800">4.2h</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">Equipe Ativa</p>
          <p className="text-2xl font-bold text-slate-800">12</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-sm text-slate-500">Pendências Críticas</p>
          <p className="text-2xl font-bold text-red-600">2</p>
        </div>
      </div>
    </div>
  );
};