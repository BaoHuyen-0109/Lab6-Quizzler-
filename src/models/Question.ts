/**
 * Represents a single true/false quiz question.
 */
export class Question {
  readonly questionText: string;
  readonly questionAnswer: boolean;

  constructor(questionText: string, questionAnswer: boolean) {
    this.questionText = questionText;
    this.questionAnswer = questionAnswer;
  }
}
