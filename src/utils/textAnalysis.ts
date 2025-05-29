
import { stopWords } from './stopWords';

export interface WordAnalysis {
  word: string;
  count: number;
  pos: string;
  lemma: string;
  definition: string;
}

const cleanText = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const detectLanguage = (text: string): 'fr' | 'en' => {
  const frenchWords = ['le', 'de', 'et', 'à', 'un', 'il', 'être', 'et', 'en', 'avoir', 'que', 'pour'];
  const englishWords = ['the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'it', 'for', 'not'];
  
  const words = text.toLowerCase().split(/\s+/).slice(0, 100);
  
  let frenchScore = 0;
  let englishScore = 0;
  
  words.forEach(word => {
    if (frenchWords.includes(word)) frenchScore++;
    if (englishWords.includes(word)) englishScore++;
  });
  
  return frenchScore > englishScore ? 'fr' : 'en';
};

const generateDefinition = (word: string, pos: string, lemma: string): string => {
  const definitions: { [key: string]: string[] } = {
    'Verb': [
      `Action ou état exprimé par "${lemma}"`,
      `Verbe décrivant une action liée à "${lemma}"`,
      `Processus ou activité de "${lemma}"`
    ],
    'Noun': [
      `Concept ou entité désignée par "${lemma}"`,
      `Objet, personne ou idée représentée par "${lemma}"`,
      `Élément ou notion de "${lemma}"`
    ],
    'Adjective': [
      `Qualité ou caractéristique de "${lemma}"`,
      `Propriété décrite par "${lemma}"`,
      `Attribut exprimé par "${lemma}"`
    ],
    'Adverb': [
      `Manière ou degré exprimé par "${lemma}"`,
      `Modification ou intensité de "${lemma}"`,
      `Circonstance décrite par "${lemma}"`
    ]
  };

  const posDefinitions = definitions[pos] || [
    `Terme linguistique: "${lemma}"`,
    `Mot de la langue: "${lemma}"`,
    `Expression: "${lemma}"`
  ];

  return posDefinitions[Math.floor(Math.random() * posDefinitions.length)];
};

export const analyzeText = (text: string): WordAnalysis[] => {
  const cleanedText = cleanText(text);
  const words = cleanedText.split(/\s+/).filter(word => 
    word.length > 2 && !stopWords.has(word)
  );

  const wordMap = new Map<string, { count: number; pos: string; lemma: string; definition: string }>();

  words.forEach(word => {
    // Simulation d'analyse grammaticale (en réalité, compromise.js serait utilisé)
    const mockPos = word.endsWith('ing') ? 'Verb' : 
                   word.endsWith('ly') ? 'Adverb' :
                   word.endsWith('ed') ? 'Verb' :
                   word.endsWith('s') ? 'Noun' : 'Noun';
    
    const mockLemma = word.endsWith('s') ? word.slice(0, -1) :
                     word.endsWith('ed') ? word.slice(0, -2) :
                     word.endsWith('ing') ? word.slice(0, -3) : word;

    const definition = generateDefinition(word, mockPos, mockLemma);

    if (wordMap.has(word)) {
      wordMap.get(word)!.count++;
    } else {
      wordMap.set(word, { count: 1, pos: mockPos, lemma: mockLemma, definition });
    }
  });

  const results: WordAnalysis[] = Array.from(wordMap.entries()).map(([word, data]) => ({
    word,
    count: data.count,
    pos: data.pos,
    lemma: data.lemma,
    definition: data.definition
  }));

  results.sort((a, b) => b.count - a.count);
  return results;
};
