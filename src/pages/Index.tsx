
import React, { useState, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { analyzeText, WordAnalysis } from '@/utils/textAnalysis';
import FileUpload from '@/components/FileUpload';
import WordCloudVisualization from '@/components/WordCloudVisualization';
import StatisticsCard from '@/components/StatisticsCard';
import AnalysisTable from '@/components/AnalysisTable';

const Index = () => {
  const [analysisResults, setAnalysisResults] = useState<WordAnalysis[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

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

        <FileUpload 
          onFileUpload={handleFileUpload}
          isProcessing={isProcessing}
          fileInputRef={fileInputRef}
        />

        {analysisResults.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <WordCloudVisualization words={analysisResults} />
            <StatisticsCard 
              analysisResults={analysisResults}
              fileName={fileName}
              onExportCSV={exportToCSV}
            />
          </div>
        )}

        {analysisResults.length > 0 && (
          <AnalysisTable analysisResults={analysisResults} />
        )}
      </div>
    </div>
  );
};

export default Index;
