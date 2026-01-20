import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../App.vue'

// Mock questions data to avoid dependency on actual questions.json
vi.mock('../questions.json', () => ({
  default: [
    {
      category: 'Principles',
      question: 'What is the supreme law of the land?',
      answers: ['Constitution', 'U.S. Constitution'],
      hint: 'Think about the founding document',
    },
    {
      category: 'Principles',
      question: 'How many amendments?',
      answers: ['27', 'Twenty-seven'],
      hint: 'Count them',
    },
    {
      category: 'Principles',
      question: 'Who is the President?',
      answers: ['The current president'],
      hint: 'Check the news',
    },
  ],
}))

describe('App - Integration Tests', () => {
  it('should render the app with title and first question', () => {
    const wrapper = mount(App)

    expect(wrapper.text()).toContain('US Civics Quiz')
    // Should show a question (one of the three, since they're shuffled)
    expect(
      wrapper.text().includes('supreme law') ||
        wrapper.text().includes('amendments') ||
        wrapper.text().includes('President'),
    ).toBe(true)
  })

  it('should not show score initially', () => {
    const wrapper = mount(App)

    expect(wrapper.text()).not.toContain('correct')
  })

  it('should complete a full quiz flow', async () => {
    const wrapper = mount(App)

    // Find and fill the input
    const input = wrapper.find('input[type="text"]')
    await input.setValue('Constitution')

    // Submit answer
    const answerButton = wrapper.findAll('button').find((btn) => btn.text() === 'Answer')
    await answerButton!.trigger('click')

    // Should show result
    expect(wrapper.text()).toContain('Correct!')

    // Score should appear
    expect(wrapper.text()).toContain('1 of 1 correct')

    // Move to next question
    const nextButton = wrapper.find('.next-button')
    await nextButton.trigger('click')

    // Input should be cleared and ready for next answer
    expect((input.element as HTMLInputElement).value).toBe('')
    expect(wrapper.text()).not.toContain('Correct!')
  })

  it('should track score across multiple questions', async () => {
    const wrapper = mount(App)

    // Answer first question correctly
    await wrapper.find('input').setValue('Constitution')
    const answerButton = wrapper.findAll('button').find((btn) => btn.text() === 'Answer')
    await answerButton!.trigger('click')

    expect(wrapper.text()).toContain('1 of 1 correct')

    // Move to next question
    await wrapper.find('.next-button').trigger('click')

    // Answer second question incorrectly
    await wrapper.find('input').setValue('Wrong')
    await wrapper
      .findAll('button')
      .find((btn) => btn.text() === 'Answer')!
      .trigger('click')

    expect(wrapper.text()).toContain('1 of 2 correct')
  })

  it('should allow marking incorrect answer as correct', async () => {
    const wrapper = mount(App)

    // Submit wrong answer
    await wrapper.find('input').setValue('Wrong')
    await wrapper
      .findAll('button')
      .find((btn) => btn.text() === 'Answer')!
      .trigger('click')

    expect(wrapper.text()).toContain('Incorrect')
    expect(wrapper.text()).toContain('0 of 1 correct')

    // Mark as correct
    const markCorrectButton = wrapper.find('.mark-correct-button')
    await markCorrectButton.trigger('click')

    expect(wrapper.text()).toContain('Correct!')
    expect(wrapper.text()).toContain('1 of 1 correct')
  })

  it('should show and hide hints', async () => {
    const wrapper = mount(App)

    // Hint should not be visible initially
    expect(wrapper.find('.hint-content').exists()).toBe(false)

    // Click hint button
    const hintButton = wrapper.findAll('button').find((btn) => btn.text() === 'Hint')
    await hintButton!.trigger('click')

    // Hint should be visible
    expect(wrapper.find('.hint-content').exists()).toBe(true)

    // Click again to hide
    await hintButton!.trigger('click')

    expect(wrapper.find('.hint-content').exists()).toBe(false)
  })
})
