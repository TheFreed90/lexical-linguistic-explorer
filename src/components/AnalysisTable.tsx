
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { WordAnalysis } from '@/utils/textAnalysis';

interface AnalysisTableProps {
  analysisResults: WordAnalysis[];
}

const AnalysisTable: React.FC<AnalysisTableProps> = ({ analysisResults }) => {
  return (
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
  );
};

export default AnalysisTable;
