import React, { useState } from 'react';
import { ArtFormData, ViewState } from '../types';
import { generateTechnicalDescription } from '../services/geminiService';
import { SparklesIcon } from '@heroicons/react/24/solid';

interface ArtViewProps {
  type: ViewState.ART_EMERGENCIAL | ViewState.ART_ATIVIDADE;
}

export const ArtView: React.FC<ArtViewProps> = ({ type }) => {
  const [formData, setFormData] = useState<ArtFormData>({
    clientName: '',
    address: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    value: '',
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [keywords, setKeywords] = useState('');

  const isEmergency = type === ViewState.ART_EMERGENCIAL;

  const handleAiGeneration = async () => {
    if (!keywords.trim()) return;
    setIsGenerating(true);
    const description = await generateTechnicalDescription(
      keywords, 
      isEmergency ? "ART Emergencial (Risco Iminente)" : "ART de Atividade de Rotina"
    );
    setFormData(prev => ({ ...prev, description }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`ART ${isEmergency ? 'Emergencial' : 'de Atividade'} registrada para ${formData.clientName}!`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form Section */}
      <div className="lg:col-span-2">
        <div className={`bg-white rounded-xl shadow-sm border ${isEmergency ? 'border-red-200' : 'border-slate-200'} p-6`}>
          {isEmergency && (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 flex items-start gap-3">
              <span className="font-bold text-xl">⚠️</span>
              <div>
                <h4 className="font-bold">Protocolo de Emergência</h4>
                <p className="text-sm">Esta ART tem prioridade máxima. O preenchimento deve ser imediato após a mitigação do risco.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Cliente / Contratante</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Nome da empresa ou pessoa"
                  value={formData.clientName}
                  onChange={e => setFormData({ ...formData, clientName: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Data de Início</label>
                <input
                  type="date"
                  required
                  className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Local da Obra/Serviço</label>
              <input
                type="text"
                required
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Endereço completo"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700">Descrição Técnica</label>
                <span className="text-xs text-slate-400">Gere com IA ao lado 👉</span>
              </div>
              <textarea
                required
                rows={5}
                className="w-full rounded-lg border-slate-300 border p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Descreva as atividades técnicas desenvolvidas..."
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button type="button" className="px-6 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium transition">
                Salvar Rascunho
              </button>
              <button 
                type="submit" 
                className={`px-8 py-2 rounded-lg text-white font-medium shadow-lg transition transform hover:-translate-y-0.5
                  ${isEmergency ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}
                `}
              >
                Emitir ART
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* AI Assistant Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl shadow-lg p-6 text-white sticky top-4">
          <div className="flex items-center gap-2 mb-4">
            <SparklesIcon className="w-6 h-6 text-yellow-300" />
            <h3 className="font-bold text-lg">Gemini Assistant</h3>
          </div>
          
          <p className="text-indigo-100 text-sm mb-4">
            Digite palavras-chave da atividade e deixe a IA redigir a descrição técnica formal para você.
          </p>

          <div className="space-y-3">
            <textarea
              className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white placeholder-indigo-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
              placeholder="Ex: Instalação elétrica, 220v, quadro de distribuição, manutenção preventiva..."
              rows={4}
              value={keywords}
              onChange={e => setKeywords(e.target.value)}
            />
            
            <button
              onClick={handleAiGeneration}
              disabled={isGenerating || !keywords}
              className="w-full bg-white text-indigo-700 font-bold py-2 rounded-lg shadow hover:bg-indigo-50 transition disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-indigo-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Gerando...
                </>
              ) : 'Gerar Descrição'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};