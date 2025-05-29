
import React, { useRef, useCallback, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3 } from 'lucide-react';
import { WordAnalysis } from '@/utils/textAnalysis';

interface WordCloudVisualizationProps {
  words: WordAnalysis[];
}

const WordCloudVisualization: React.FC<WordCloudVisualizationProps> = ({ words }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

  useEffect(() => {
    if (words.length > 0) {
      generateWordCloud(words);
    }
  }, [words, generateWordCloud]);

  return (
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
  );
};

export default WordCloudVisualization;
