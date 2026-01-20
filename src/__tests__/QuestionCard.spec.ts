import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import QuestionCard from '@/components/QuestionCard.vue'
import type { Question } from '@/types/quiz'

const mockQuestion: Question = {
  category: 'Test Category',
  question: 'What is the supreme law of the land?',
  answers: ['Constitution', 'U.S. Constitution'],
  hint: 'Think about the founding document',
}

describe('QuestionCard', () => {
  describe('question display', () => {
    it('should render question details correctly', () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
        },
      })

      expect(wrapper.text()).toContain('Test Category')
      expect(wrapper.text()).toContain('What is the supreme law of the land?')
    })
  })

  describe('answer submission', () => {
    it('should emit submit-answer event when Answer button clicked', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
        },
      })

      await wrapper.find('input').setValue('Constitution')
      await wrapper.find('button').trigger('click')

      expect(wrapper.emitted('submit-answer')).toBeTruthy()
      expect(wrapper.emitted('submit-answer')![0]).toEqual(['Constitution'])
    })

    it('should emit submit-answer on Enter key', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
        },
      })

      await wrapper.find('input').setValue('Constitution')
      await wrapper.find('input').trigger('keyup.enter')

      expect(wrapper.emitted('submit-answer')).toBeTruthy()
    })

    it('should disable input and button after answer is submitted', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: true,
          isCorrect: false,
        },
      })

      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
      expect(wrapper.find('button').attributes('disabled')).toBeDefined()
    })
  })

  describe('hint functionality', () => {
    it('should toggle hint visibility when Hint button clicked', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
        },
      })

      expect(wrapper.find('.hint-content').exists()).toBe(false)

      const hintButton = wrapper.findAll('button').find((btn) => btn.text() === 'Hint')
      await hintButton!.trigger('click')

      expect(wrapper.find('.hint-content').exists()).toBe(true)
      expect(wrapper.text()).toContain('Think about the founding document')
    })

    it('should update button text when hint is shown', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
        },
      })

      const hintButton = wrapper.findAll('button').find((btn) => btn.text() === 'Hint')
      await hintButton!.trigger('click')

      expect(hintButton!.text()).toBe('Hide Hint')
    })
  })

  describe('result display', () => {
    it('should show correct message when answer is correct', () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: true,
          isCorrect: true,
        },
      })

      expect(wrapper.find('.correct').exists()).toBe(true)
      expect(wrapper.text()).toContain('✓ Correct!')
    })

    it('should show incorrect message when answer is wrong', () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: true,
          isCorrect: false,
        },
      })

      expect(wrapper.find('.incorrect').exists()).toBe(true)
      expect(wrapper.text()).toContain('✗ Incorrect')
    })

    it('should show all acceptable answers after submission', () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: true,
          isCorrect: false,
        },
      })

      expect(wrapper.text()).toContain('Constitution')
      expect(wrapper.text()).toContain('U.S. Constitution')
    })

    it('should show mark-correct button only when answer is incorrect', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: true,
          isCorrect: false,
        },
      })

      const markCorrectButton = wrapper.find('.mark-correct-button')
      expect(markCorrectButton.exists()).toBe(true)

      await wrapper.setProps({ isCorrect: true })
      expect(wrapper.find('.mark-correct-button').exists()).toBe(false)
    })

    it('should emit mark-correct event when button clicked', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: true,
          isCorrect: false,
        },
      })

      await wrapper.find('.mark-correct-button').trigger('click')

      expect(wrapper.emitted('mark-correct')).toBeTruthy()
    })
  })

  describe('next question navigation', () => {
    it('should emit next-question event when Next button clicked', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
          hasMoreQuestions: true,
        },
      })

      const nextButton = wrapper.find('.next-button')
      await nextButton.trigger('click')

      expect(wrapper.emitted('next-question')).toBeTruthy()
    })

    it('should disable Next button when no more questions', () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
          hasMoreQuestions: false,
        },
      })

      expect(wrapper.find('.next-button').attributes('disabled')).toBeDefined()
    })
  })

  describe('resetInput', () => {
    it('should clear input and hide hint when reset', async () => {
      const wrapper = mount(QuestionCard, {
        props: {
          question: mockQuestion,
          hasAnswered: false,
          isCorrect: false,
        },
      })

      // Set some state
      await wrapper.find('input').setValue('Test answer')
      const hintButton = wrapper.findAll('button').find((btn) => btn.text() === 'Hint')
      await hintButton!.trigger('click')

      // Reset
      ;(wrapper.vm as any).resetInput()
      await wrapper.vm.$nextTick()

      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('')
      expect(wrapper.find('.hint-content').exists()).toBe(false)
    })
  })
})
