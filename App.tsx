import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ViewState } from './types';
import { ArtView } from './components/ArtViews';
import { OmView, ProgramacaoView } from './components/OperationalViews';
import { RelatorioView } from './components/RelatorioView';

const App = () => {
  // Default to Programacao for a dashboard-like start
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.PROGRAMACAO);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.ART_EMERGENCIAL:
        return <ArtView type={ViewState.ART_EMERGENCIAL} />;
      case ViewState.ART_ATIVIDADE:
        return <ArtView type={ViewState.ART_ATIVIDADE} />;
      case ViewState.PROGRAMACAO:
        return <ProgramacaoView />;
      case ViewState.OM:
        return <OmView />;
      case ViewState.RELATORIO:
        return <RelatorioView />;
      default:
        return <div className="text-center p-10">Selecione uma opção no menu.</div>;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;