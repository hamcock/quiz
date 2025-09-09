import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, AlertTriangle, CheckCircle } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-foreground mb-2">
            Quiz Cronometrado
          </CardTitle>
          <p className="text-lg text-muted-foreground">
            Sistema de Avaliação com Tempo Limitado
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4">
            <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg border">
              <Clock className="h-6 w-6 text-primary" />
              <div>
                <h3 className="font-semibold text-primary">Tempo por Questão</h3>
                <p className="text-muted-foreground">4 minutos para cada uma das 25 questões</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-4 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
              <AlertTriangle className="h-6 w-6 text-yellow-500" />
              <div>
                <h3 className="font-semibold text-yellow-500">Atenção</h3>
                <p className="text-muted-foreground">Não é possível voltar para questões anteriores</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
              <CheckCircle className="h-6 w-6 text-green-500" />
              <div>
                <h3 className="font-semibold text-green-500">Timer Individual</h3>
                <p className="text-muted-foreground">Cada questão tem seu próprio cronômetro de 4 minutos</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4 p-4 bg-muted/50 rounded-lg border">
            <h3 className="font-semibold text-foreground">Instruções:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Responda todas as questões de múltipla escolha</li>
              <li>• Cada questão tem 4 minutos para ser respondida</li>
              <li>• Você deve responder cada questão antes de avançar</li>
              <li>• Não é possível voltar para questões anteriores</li>
              <li>• Se o tempo esgotar, a questão será marcada como não respondida</li>
              <li>• O quiz avança automaticamente para a próxima questão</li>
            </ul>
          </div>
          
          <Button 
            onClick={onStart}
            size="lg"
            className="w-full text-lg py-6"
          >
            Iniciar Quiz
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
