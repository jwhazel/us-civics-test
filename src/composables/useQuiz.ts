import { ref, computed } from 'vue'
import type { Question } from '@/types/quiz'

/**
 * Shuffles an array using the Fisher-Yates algorithm
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = shuffled[i]
    shuffled[i] = shuffled[j]!
    shuffled[j] = temp!
  }
  return shuffled
}

/**
 * Checks if a user's answer matches any of the acceptable answers
 */
export function checkAnswerMatch(userAnswer: string, acceptableAnswers: string[]): boolean {
  const normalized = userAnswer.trim().toLowerCase()
  if (normalized === '') return false

  return acceptableAnswers.some((answer) => answer.toLowerCase().includes(normalized))
}

/**
 * Composable for managing quiz state and logic
 *
 * @param questions - Array of quiz questions
 * @returns Quiz state and methods for interaction
 *
 * @example
 * ```ts
 * const quiz = useQuiz(questions)
 * quiz.submitAnswer('Constitution')
 * quiz.nextQuestion()
 * ```
 */
export function useQuiz(questions: Question[]) {
  const currentQuestionIndex = ref(0)
  const correctAnswers = ref(0)
  const totalAnswered = ref(0)
  const hasAnswered = ref(false)
  const isCorrect = ref(false)

  const currentQuestion = computed(() => questions[currentQuestionIndex.value]!)
  const hasMoreQuestions = computed(() => currentQuestionIndex.value < questions.length - 1)

  const submitAnswer = (userAnswer: string) => {
    if (hasAnswered.value) return

    const question = currentQuestion.value
    if (!question) return

    isCorrect.value = checkAnswerMatch(userAnswer, question.answers)
    hasAnswered.value = true
    totalAnswered.value++

    if (isCorrect.value) {
      correctAnswers.value++
    }
  }

  const markAsCorrect = () => {
    if (isCorrect.value) return
    isCorrect.value = true
    correctAnswers.value++
  }

  const nextQuestion = () => {
    if (!hasMoreQuestions.value) return

    currentQuestionIndex.value++
    hasAnswered.value = false
    isCorrect.value = false
  }

  return {
    currentQuestion,
    currentQuestionIndex,
    correctAnswers,
    totalAnswered,
    hasAnswered,
    isCorrect,
    hasMoreQuestions,
    submitAnswer,
    markAsCorrect,
    nextQuestion,
  }
}
