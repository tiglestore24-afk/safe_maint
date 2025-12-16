export enum ViewState {
  ART_EMERGENCIAL = 'ART emergencial',
  ART_ATIVIDADE = 'ART da atividade',
  PROGRAMACAO = 'Programação',
  OM = 'OM',
  RELATORIO = 'Relatório'
}

export interface OMItem {
  id: string;
  title: string;
  priority: 'Alta' | 'Média' | 'Baixa';
  status: 'Pendente' | 'Em Andamento' | 'Concluído';
  date: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  task: string;
  location: string;
  technician: string;
}

export interface ArtFormData {
  clientName: string;
  address: string;
  description: string;
  date: string;
  value: string;
}