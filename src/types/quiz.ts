export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface UserAnswer {
  questionId: number;
  selectedOption: number;
  timeSpent: number;
}

export interface QuizState {
  currentQuestion: number;
  answers: UserAnswer[];
  timeRemaining: number;
  isCompleted: boolean;
  isStarted: boolean;
}
