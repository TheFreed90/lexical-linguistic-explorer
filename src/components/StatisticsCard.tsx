
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { WordAnalysis } from '@/utils/textAnalysis';

interface StatisticsCardProps {
  analysisResults: WordAnalysis[];
  fileName: string;
  onExportCSV: () => void;
}

const StatisticsCard: React.FC<StatisticsCardProps> = ({ analysisResults, fileName, onExportCSV }) => {
  return (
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
          onClick={onExportCSV}
          className="w-full mt-4"
          variant="outline"
        >
          <Download className="mr-2 h-4 w-4" />
          Exporter en CSV
        </Button>
      </CardContent>
    </Card>
  );
};

export default StatisticsCard;
