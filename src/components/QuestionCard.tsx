import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Question } from '../types/quiz';
import { ChevronRight } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (selectedOption: number) => void;
  isLastQuestion: boolean;
}

export function QuestionCard({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer,
  isLastQuestion 
}: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<string>('');

  const handleSubmit = () => {
    if (selectedOption !== '') {
      onAnswer(parseInt(selectedOption));
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <span className="bg-primary/20 text-primary text-sm font-medium px-3 py-1 rounded-full border border-primary/20">
              Questão {questionNumber} de {totalQuestions}
            </span>
          </div>
        </div>
        <CardTitle className="text-xl md:text-2xl leading-relaxed text-foreground">
          {question.question}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <RadioGroup 
          value={selectedOption} 
          onValueChange={setSelectedOption}
          className="space-y-3"
        >
          {question.options.map((option, index) => (
            <div 
              key={index} 
              className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
            >
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <Label 
                htmlFor={`option-${index}`} 
                className="flex-1 cursor-pointer text-base leading-relaxed"
              >
                {option}
              </Label>
            </div>
          ))}
        </RadioGroup>
        
        <div className="flex justify-end pt-4">
          <Button 
            onClick={handleSubmit}
            disabled={selectedOption === ''}
            size="lg"
            className="flex items-center gap-2"
          >
            {isLastQuestion ? 'Finalizar Quiz' : 'Próxima Questão'}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
