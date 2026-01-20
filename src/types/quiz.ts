export interface Question {
  category: string
  question: string
  answers: string[]
  hint: string
}

export interface QuizScore {
  correct: number
  total: number
  percentage: number
}

export type ScoreColor = 'score-green' | 'score-orange' | 'score-red' | ''
