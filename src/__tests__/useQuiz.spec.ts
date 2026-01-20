import { describe, it, expect, beforeEach } from 'vitest'
import { useQuiz, shuffleArray, checkAnswerMatch } from '@/composables/useQuiz'
import type { Question } from '@/types/quiz'

describe('useQuiz', () => {
  const mockQuestions: Question[] = [
    {
      category: 'Test Category',
      question: 'What is the supreme law?',
      answers: ['Constitution', 'U.S. Constitution', 'The Constitution'],
      hint: 'Think about the founding document',
    },
    {
      category: 'Test Category',
      question: 'How many amendments?',
      answers: ['27', 'Twenty-seven'],
      hint: 'Think about the number',
    },
  ]

  let quiz: ReturnType<typeof useQuiz>

  beforeEach(() => {
    quiz = useQuiz(mockQuestions)
  })

  describe('initial state', () => {
    it('should start at the first question', () => {
      expect(quiz.currentQuestion.value).toEqual(mockQuestions[0])
      expect(quiz.currentQuestionIndex.value).toBe(0)
    })

    it('should have no answers submitted initially', () => {
      expect(quiz.totalAnswered.value).toBe(0)
      expect(quiz.correctAnswers.value).toBe(0)
      expect(quiz.hasAnswered.value).toBe(false)
    })

    it('should indicate more questions are available', () => {
      expect(quiz.hasMoreQuestions.value).toBe(true)
    })
  })

  describe('submitAnswer', () => {
    it('should mark answer as correct when it matches', () => {
      quiz.submitAnswer('Constitution')

      expect(quiz.isCorrect.value).toBe(true)
      expect(quiz.hasAnswered.value).toBe(true)
      expect(quiz.totalAnswered.value).toBe(1)
      expect(quiz.correctAnswers.value).toBe(1)
    })

    it('should mark answer as incorrect when it does not match', () => {
      quiz.submitAnswer('Wrong answer')

      expect(quiz.isCorrect.value).toBe(false)
      expect(quiz.hasAnswered.value).toBe(true)
      expect(quiz.totalAnswered.value).toBe(1)
      expect(quiz.correctAnswers.value).toBe(0)
    })

    it('should handle partial matches correctly', () => {
      // "constitution" is contained in "U.S. Constitution"
      quiz.submitAnswer('constitution')

      expect(quiz.isCorrect.value).toBe(true)
      expect(quiz.correctAnswers.value).toBe(1)
    })

    it('should treat empty answer as incorrect', () => {
      quiz.submitAnswer('')

      expect(quiz.isCorrect.value).toBe(false)
      expect(quiz.correctAnswers.value).toBe(0)
    })

    it('should ignore duplicate submissions', () => {
      quiz.submitAnswer('Constitution')
      quiz.submitAnswer('Another answer')

      expect(quiz.totalAnswered.value).toBe(1)
      expect(quiz.correctAnswers.value).toBe(1)
    })
  })

  describe('markAsCorrect', () => {
    it('should change incorrect answer to correct and update score', () => {
      quiz.submitAnswer('Wrong answer')
      expect(quiz.correctAnswers.value).toBe(0)

      quiz.markAsCorrect()

      expect(quiz.isCorrect.value).toBe(true)
      expect(quiz.correctAnswers.value).toBe(1)
    })

    it('should not double-count when called on already correct answer', () => {
      quiz.submitAnswer('Constitution')
      const initialCorrect = quiz.correctAnswers.value

      quiz.markAsCorrect()

      expect(quiz.correctAnswers.value).toBe(initialCorrect)
    })
  })

  describe('nextQuestion', () => {
    it('should advance to the next question', () => {
      quiz.nextQuestion()

      expect(quiz.currentQuestionIndex.value).toBe(1)
      expect(quiz.currentQuestion.value).toEqual(mockQuestions[1])
    })

    it('should reset answer state when moving to next question', () => {
      quiz.submitAnswer('Constitution')
      quiz.nextQuestion()

      expect(quiz.hasAnswered.value).toBe(false)
      expect(quiz.isCorrect.value).toBe(false)
    })

    it('should preserve score across questions', () => {
      quiz.submitAnswer('Constitution')
      quiz.nextQuestion()

      expect(quiz.totalAnswered.value).toBe(1)
      expect(quiz.correctAnswers.value).toBe(1)
    })

    it('should indicate no more questions at the end', () => {
      quiz.nextQuestion() // Move to question 2

      expect(quiz.hasMoreQuestions.value).toBe(false)
    })

    it('should not advance beyond last question', () => {
      quiz.nextQuestion()
      quiz.nextQuestion() // Try to go past the end

      expect(quiz.currentQuestionIndex.value).toBe(1)
    })
  })

  describe('full quiz flow', () => {
    it('should track complete quiz session correctly', () => {
      // Answer first question correctly
      quiz.submitAnswer('Constitution')
      expect(quiz.correctAnswers.value).toBe(1)
      expect(quiz.totalAnswered.value).toBe(1)

      // Move to next question
      quiz.nextQuestion()
      expect(quiz.hasAnswered.value).toBe(false)

      // Answer second question incorrectly
      quiz.submitAnswer('Wrong')
      expect(quiz.correctAnswers.value).toBe(1)
      expect(quiz.totalAnswered.value).toBe(2)

      // Final state
      expect(quiz.hasMoreQuestions.value).toBe(false)
    })
  })
})

describe('shuffleArray', () => {
  it('should return array with same length', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffleArray(input)

    expect(result.length).toBe(input.length)
  })

  it('should contain all original elements', () => {
    const input = [1, 2, 3, 4, 5]
    const result = shuffleArray(input)

    input.forEach((item) => {
      expect(result).toContain(item)
    })
  })

  it('should not modify original array', () => {
    const input = [1, 2, 3, 4, 5]
    const original = [...input]
    shuffleArray(input)

    expect(input).toEqual(original)
  })
})

describe('checkAnswerMatch', () => {
  const acceptableAnswers = ['Constitution', 'U.S. Constitution', 'The Constitution']

  it('should match exact answer (case insensitive)', () => {
    expect(checkAnswerMatch('Constitution', acceptableAnswers)).toBe(true)
    expect(checkAnswerMatch('constitution', acceptableAnswers)).toBe(true)
    expect(checkAnswerMatch('CONSTITUTION', acceptableAnswers)).toBe(true)
  })

  it('should match partial answer contained in acceptable answer', () => {
    expect(checkAnswerMatch('constitution', acceptableAnswers)).toBe(true)
  })

  it('should reject answer not in acceptable list', () => {
    expect(checkAnswerMatch('Bill of Rights', acceptableAnswers)).toBe(false)
  })

  it('should reject empty string', () => {
    expect(checkAnswerMatch('', acceptableAnswers)).toBe(false)
  })

  it('should trim whitespace before matching', () => {
    expect(checkAnswerMatch('  Constitution  ', acceptableAnswers)).toBe(true)
  })
})
