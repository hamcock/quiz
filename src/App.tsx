import { useState, useCallback } from 'react';
import { StartScreen } from './components/StartScreen';
import { QuestionCard } from './components/QuestionCard';
import { ResultsScreen } from './components/ResultsScreen';
import { Timer } from './components/Timer';
import { TotalTimeTracker } from './components/TotalTimeTracker';
import { questions } from './data/questions';
import { QuizState, UserAnswer } from './types/quiz';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const QUESTION_TIME = 240; // 4 minutos por questão em segundos

function App() {
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: [],
    timeRemaining: QUESTION_TIME,
    isCompleted: false,
    isStarted: false,
  });

  const [showTimeUpDialog, setShowTimeUpDialog] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [totalTimeSpent, setTotalTimeSpent] = useState<number>(0);
  const [timerKey, setTimerKey] = useState<number>(0);

  const handleStart = useCallback(() => {
    setQuizState(prev => ({
      ...prev,
      isStarted: true,
      timeRemaining: QUESTION_TIME,
    }));
    setQuestionStartTime(Date.now());
    setTotalTimeSpent(0);
    setTimerKey(0);
  }, []);

  const handleAnswer = useCallback((selectedOption: number) => {
    const currentTime = Date.now();
    const timeSpent = Math.round((currentTime - questionStartTime) / 1000);
    
    const answer: UserAnswer = {
      questionId: questions[quizState.currentQuestion].id,
      selectedOption,
      timeSpent,
    };

    setTotalTimeSpent(prev => prev + timeSpent);

    setQuizState(prev => {
      const newAnswers = [...prev.answers, answer];
      const isLastQuestion = prev.currentQuestion === questions.length - 1;
      
      return {
        ...prev,
        answers: newAnswers,
        currentQuestion: isLastQuestion ? prev.currentQuestion : prev.currentQuestion + 1,
        isCompleted: isLastQuestion,
        timeRemaining: QUESTION_TIME,
      };
    });

    if (quizState.currentQuestion < questions.length - 1) {
      setQuestionStartTime(Date.now());
      setTimerKey(prev => prev + 1);
    }
  }, [quizState.currentQuestion, questionStartTime]);

  const handleQuestionTimeUp = useCallback(() => {
    const timeSpent = QUESTION_TIME;
    
    const answer: UserAnswer = {
      questionId: questions[quizState.currentQuestion].id,
      selectedOption: -1,
      timeSpent,
    };

    setTotalTimeSpent(prev => prev + timeSpent);

    setQuizState(prev => {
      const newAnswers = [...prev.answers, answer];
      const isLastQuestion = prev.currentQuestion === questions.length - 1;
      
      return {
        ...prev,
        answers: newAnswers,
        currentQuestion: isLastQuestion ? prev.currentQuestion : prev.currentQuestion + 1,
        isCompleted: isLastQuestion,
        timeRemaining: QUESTION_TIME,
      };
    });

    if (quizState.currentQuestion < questions.length - 1) {
      setQuestionStartTime(Date.now());
      setTimerKey(prev => prev + 1);
      setShowTimeUpDialog(true);
    } else {
      setQuizState(prev => ({ ...prev, isCompleted: true }));
    }
  }, [quizState.currentQuestion]);

  const handleRestart = useCallback(() => {
    setQuizState({
      currentQuestion: 0,
      answers: [],
      timeRemaining: QUESTION_TIME,
      isCompleted: false,
      isStarted: false,
    });
    setShowTimeUpDialog(false);
    setQuestionStartTime(Date.now());
    setTotalTimeSpent(0);
    setTimerKey(0);
  }, []);

  if (!quizState.isStarted) {
    return <StartScreen onStart={handleStart} />;
  }

  if (quizState.isCompleted) {
    return (
      <>
        <ResultsScreen
          answers={quizState.answers}
          questions={questions}
          timeSpent={totalTimeSpent}
          onRestart={handleRestart}
        />
        <AlertDialog open={showTimeUpDialog} onOpenChange={setShowTimeUpDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Tempo da Questão Esgotado!</AlertDialogTitle>
              <AlertDialogDescription>
                O tempo para esta questão chegou ao fim. Vamos para a próxima questão.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction onClick={() => setShowTimeUpDialog(false)}>
                Continuar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-card rounded-lg shadow-sm p-4 border space-y-4">
          <TotalTimeTracker initialTime={totalTimeSpent} startTime={questionStartTime} />
          <div className="border-t border-border"></div>
          <Timer
            key={timerKey}
            timeRemaining={quizState.timeRemaining}
            totalTime={QUESTION_TIME}
            onTimeUp={handleQuestionTimeUp}
            questionNumber={quizState.currentQuestion + 1}
            totalQuestions={questions.length}
          />
        </div>

        <QuestionCard
          question={questions[quizState.currentQuestion]}
          questionNumber={quizState.currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
          isLastQuestion={quizState.currentQuestion === questions.length - 1}
        />

        <div className="bg-card rounded-lg shadow-sm p-4 border">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progresso</span>
            <span>{quizState.currentQuestion + 1} de {questions.length}</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((quizState.currentQuestion + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
