import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateTechnicalDescription = async (keywords: string, type: string): Promise<string> => {
  if (!apiKey) return "API Key not configured.";

  try {
    const prompt = `
      Atue como um engenheiro sênior experiente.
      Escreva uma descrição técnica formal e precisa para uma ${type} (Anotação de Responsabilidade Técnica).
      
      Dados brutos/Palavras-chave fornecidas: "${keywords}"
      
      A saída deve ser apenas o texto da descrição técnica, em português do Brasil, pronto para ser inserido em um formulário oficial. Mantenha tom profissional e técnico. Máximo de 1 parágrafo.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Não foi possível gerar a descrição.";
  } catch (error) {
    console.error("Error generating ART description:", error);
    return "Erro ao conectar com a IA para gerar a descrição.";
  }
};

export const analyzeReportData = async (activeOms: number, completedOms: number, pendingArts: number): Promise<string> => {
  if (!apiKey) return "API Key not configured.";

  try {
    const prompt = `
      Analise os seguintes dados de produtividade de uma equipe de engenharia e manutenção:
      - Ordens de Manutenção Ativas: ${activeOms}
      - Ordens de Manutenção Concluídas (mês): ${completedOms}
      - ARTs Pendentes: ${pendingArts}

      Forneça um feedback executivo curto (máximo 3 frases) sobre a performance da equipe e sugestões de ação. Seja direto e motivador.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Análise indisponível.";
  } catch (error) {
    console.error("Error analyzing report:", error);
    return "Erro ao analisar os dados.";
  }
};