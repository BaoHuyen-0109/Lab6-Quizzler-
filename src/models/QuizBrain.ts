import { QUIZ_QUESTIONS } from '../constants/quizQuestions';
import { Question } from './Question';

/**
 * Manages quiz progression, answer checking, and reset logic.
 */
export class QuizBrain {
  private readonly questionBank: readonly Question[];
  private questionNumber = 0;

  constructor(questions: readonly Question[] = QUIZ_QUESTIONS) {
    if (questions.length === 0) {
      throw new Error('QuizBrain requires at least one question.');
    }
    this.questionBank = questions;
  }

  /** Returns the text of the question at the given index (or active question). */
  getQuestionText(index: number = this.questionNumber): string {
    return this.questionBank[index].questionText;
  }

  /** Returns the expected boolean answer at the given index (or active question). */
  getCorrectAnswer(index: number = this.questionNumber): boolean {
    return this.questionBank[index].questionAnswer;
  }

  /** Returns the zero-based index of the active question. */
  getCurrentIndex(): number {
    return this.questionNumber;
  }

  /** Returns the total number of questions in the quiz. */
  getTotalQuestions(): number {
    return this.questionBank.length;
  }

  /** Returns true when the given (or active) question is the last question in the bank. */
  isFinished(index: number = this.questionNumber): boolean {
    return index >= this.questionBank.length - 1;
  }

  /** Returns the next question index without mutating state. */
  getNextIndex(index: number = this.questionNumber): number {
    return index < this.questionBank.length - 1 ? index + 1 : index;
  }

  /** Advances to the next question if available. */
  nextQuestion(): void {
    this.questionNumber = this.getNextIndex(this.questionNumber);
  }

  /** Resets progression back to the first question. */
  reset(): void {
    this.questionNumber = 0;
  }
}
