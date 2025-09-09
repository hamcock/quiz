import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import { Clock } from 'lucide-react';

interface TimerProps {
  timeRemaining: number;
  totalTime: number;
  onTimeUp: () => void;
  questionNumber: number;
  totalQuestions: number;
}

export function Timer({ timeRemaining, totalTime, onTimeUp, questionNumber, totalQuestions }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(timeRemaining);

  // Reset o timer sempre que timeRemaining mudar (nova questão)
  useEffect(() => {
    setTimeLeft(timeRemaining);
  }, [timeRemaining]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = ((totalTime - timeLeft) / totalTime) * 100;
  const isLowTime = timeLeft < 60; // Menos de 1 minuto

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className={`h-5 w-5 ${isLowTime ? 'text-red-500' : 'text-primary'}`} />
          <span className="text-sm font-medium text-muted-foreground">
            Questão {questionNumber} de {totalQuestions}
          </span>
        </div>
        <span className={`font-mono text-2xl font-bold ${isLowTime ? 'text-red-500' : 'text-primary'}`}>
          {formatTime(timeLeft)}
        </span>
      </div>
      <Progress 
        value={progressPercentage} 
        className="w-full h-3"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Tempo restante para esta questão</span>
        <span>4 minutos por questão</span>
      </div>
      {isLowTime && (
        <p className="text-xs text-red-500 font-medium text-center animate-pulse">
          ⚠️ Atenção: Menos de 1 minuto restante!
        </p>
      )}
    </div>
  );
}
