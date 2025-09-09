import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UserAnswer, Question } from '../types/quiz';
import { CheckCircle, XCircle, Trophy, RotateCcw, Clock, Award, Frown } from 'lucide-react';

interface ResultsScreenProps {
  answers: UserAnswer[];
  questions: Question[];
  timeSpent: number;
  onRestart: () => void;
}

export function ResultsScreen({ 
  answers, 
  questions, 
  timeSpent, 
  onRestart 
}: ResultsScreenProps) {
  const correctAnswers = answers.filter((answer) => {
    const question = questions.find(q => q.id === answer.questionId);
    return question && question.correctAnswer === answer.selectedOption;
  }).length;

  const unansweredQuestions = answers.filter(answer => answer.selectedOption === -1).length;

  const score = (correctAnswers / questions.length) * 100;
  const isApproved = score >= 50;

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreMessage = (score: number) => {
    if (score >= 90) return 'Excelente! Desempenho incrível!';
    if (score >= 70) return 'Muito bom! Acima da média.';
    if (score >= 50) return 'Bom! Você atingiu o mínimo.';
    if (score >= 30) return 'Quase lá! Continue estudando.';
    return 'Precisa de mais estudo. Não desista!';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <Card className="w-full max-w-4xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Trophy className="h-12 w-12 text-yellow-500" />
          </div>
          <CardTitle className="text-3xl font-bold text-foreground mb-2">
            Quiz Finalizado!
          </CardTitle>
          <p className="text-lg text-muted-foreground">
            Confira seu desempenho
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className={`text-center mb-4 p-3 rounded-lg ${isApproved ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
            <div className="flex items-center justify-center gap-2">
              {isApproved ? <Award className="h-6 w-6" /> : <Frown className="h-6 w-6" />}
              <h3 className="font-bold text-xl">{isApproved ? 'APROVADO' : 'REPROVADO'}</h3>
            </div>
            <p className="text-sm mt-1">{isApproved ? 'Você atingiu a nota mínima para aprovação.' : 'Você não atingiu a nota mínima. Continue estudando!'}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Resultado Final
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className={`text-4xl font-bold ${getScoreColor(score)} mb-2`}>
                    {score.toFixed(1)}%
                  </div>
                  <p className="text-lg font-medium text-muted-foreground">
                    {getScoreMessage(score)}
                  </p>
                </div>
                <Progress value={score} className="w-full h-3" />
                <div className="grid grid-cols-3 gap-2 text-center text-sm">
                  <div>
                    <span className="text-green-500 font-medium">{correctAnswers}</span>
                    <p className="text-muted-foreground">corretas</p>
                  </div>
                  <div>
                    <span className="text-red-500 font-medium">{questions.length - correctAnswers - unansweredQuestions}</span>
                    <p className="text-muted-foreground">incorretas</p>
                  </div>
                  <div>
                    <span className="text-gray-500 font-medium">{unansweredQuestions}</span>
                    <p className="text-muted-foreground">não resp.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Estatísticas de Tempo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tempo total utilizado:</span>
                    <span className="font-medium">{formatTime(timeSpent)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tempo médio/questão:</span>
                    <span className="font-medium">{formatTime(Math.round(timeSpent / questions.length))}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tempo limite total:</span>
                    <span className="font-medium">1h 40min 00s</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center pt-4">
            <Button 
              onClick={onRestart}
              size="lg"
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Refazer Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
