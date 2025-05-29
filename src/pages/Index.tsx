import React, { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Upload, Download, FileText, BarChart3 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface WordAnalysis {
  word: string;
  count: number;
  pos: string;
  lemma: string;
  definition: string;
}

const Index = () => {
  const [analysisResults, setAnalysisResults] = useState<WordAnalysis[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  // Mots vides en français et anglais
  const stopWords = new Set([
    // Français
    'le', 'de', 'un', 'à', 'être', 'et', 'en', 'avoir', 'que', 'pour', 'dans', 'ce', 'il', 'une', 'sur', 'avec', 'ne', 'se', 'pas', 'tout', 'pouvoir', 'son', 'une', 'sur', 'avec', 'ne', 'se', 'pas', 'tout', 'pouvoir', 'son', 'cette', 'du', 'la', 'des', 'les', 'au', 'aux', 'mais', 'ou', 'donc', 'or', 'ni', 'car', 'si', 'comme', 'quand', 'très', 'bien', 'encore', 'aussi', 'plus', 'moins', 'ici', 'là', 'maintenant', 'alors', 'après', 'avant', 'pendant', 'depuis', 'jusqu', 'vers', 'chez', 'par', 'pour', 'sans', 'sous', 'sur', 'entre', 'contre', 'parmi',
    // Anglais
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take', 'people', 'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other', 'than', 'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also', 'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way', 'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us'
  ]);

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
    // Simple mock definition generator based on POS and word patterns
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

  const analyzeText = useCallback((text: string) => {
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
  }, []);

  const generateWordCloud = useCallback((words: WordAnalysis[]) => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Simple word cloud implementation
    const maxCount = Math.max(...words.map(w => w.count));
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];

    words.slice(0, 50).forEach((word, index) => {
      const fontSize = Math.max(12, (word.count / maxCount) * 48);
      const x = Math.random() * (canvas.width - 100) + 50;
      const y = Math.random() * (canvas.height - 50) + 25;
      const color = colors[index % colors.length];

      ctx.font = `${fontSize}px Arial`;
      ctx.fillStyle = color;
      ctx.fillText(word.word, x, y);
    });
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setFileName(file.name);

    try {
      let text = '';

      if (file.type === 'text/plain') {
        text = await file.text();
      } else if (file.type === 'application/pdf') {
        // En réalité, pdf.js serait utilisé ici
        text = "Simulation du contenu PDF extrait. Cette application nécessiterait pdf.js pour l'extraction réelle.";
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        // En réalité, mammoth.js serait utilisé ici
        text = "Simulation du contenu DOCX extrait. Cette application nécessiterait mammoth.js pour l'extraction réelle.";
      } else {
        throw new Error('Format de fichier non supporté');
      }

      const results = analyzeText(text);
      setAnalysisResults(results);
      generateWordCloud(results);

      toast({
        title: "Analyse terminée",
        description: `${results.length} mots uniques analysés dans ${file.name}`,
      });
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de traiter le fichier",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const exportToCSV = () => {
    if (analysisResults.length === 0) return;

    const headers = ['Mot', 'Occurrences', 'Catégorie', 'Lemme', 'Définition'];
    const csvContent = [
      headers.join(','),
      ...analysisResults.map(row => 
        `"${row.word}",${row.count},"${row.pos}","${row.lemma}","${row.definition}"`
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `analyse_${fileName || 'texte'}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Analyseur de Texte Avancé
          </h1>
          <p className="text-lg text-gray-600">
            Analysez vos documents avec extraction automatique, analyse grammaticale et visualisation
          </p>
        </div>

        {/* Zone d'upload */}
        <Card className="border-2 border-dashed border-blue-300 hover:border-blue-400 transition-colors">
          <CardContent className="p-8">
            <div className="text-center">
              <Upload className="mx-auto h-12 w-12 text-blue-500 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Importez votre document</h3>
              <p className="text-gray-600 mb-4">
                Formats supportés : .txt, .pdf, .docx (jusqu'à 10MB)
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.pdf,.docx"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Traitement...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" />
                    Choisir un fichier
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {analysisResults.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Nuage de mots */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Nuage de Mots
                </CardTitle>
              </CardHeader>
              <CardContent>
                <canvas
                  ref={canvasRef}
                  width={400}
                  height={300}
                  className="w-full border rounded"
                />
              </CardContent>
            </Card>

            {/* Statistiques */}
            <Card>
              <CardHeader>
                <CardTitle>Statistiques</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded">
                    <div className="text-2xl font-bold text-blue-600">
                      {analysisResults.length}
                    </div>
                    <div className="text-sm text-gray-600">Mots uniques</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded">
                    <div className="text-2xl font-bold text-green-600">
                      {analysisResults.reduce((sum, word) => sum + word.count, 0)}
                    </div>
                    <div className="text-sm text-gray-600">Total mots</div>
                  </div>
                </div>
                <Button
                  onClick={exportToCSV}
                  className="w-full mt-4"
                  variant="outline"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Exporter en CSV
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tableau des résultats */}
        {analysisResults.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Analyse Détaillée</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-96 overflow-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Mot</TableHead>
                      <TableHead>Occurrences</TableHead>
                      <TableHead>Catégorie</TableHead>
                      <TableHead>Lemme</TableHead>
                      <TableHead>Définition</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analysisResults.slice(0, 100).map((word, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{word.word}</TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                            {word.count}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                            {word.pos}
                          </span>
                        </TableCell>
                        <TableCell className="text-gray-600">{word.lemma}</TableCell>
                        <TableCell className="text-sm text-gray-700 max-w-xs truncate" title={word.definition}>
                          {word.definition}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Index;
