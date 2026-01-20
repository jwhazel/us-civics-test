import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ScoreDisplay from '@/components/ScoreDisplay.vue'

describe('ScoreDisplay', () => {
  it('should not display when total is 0', () => {
    const wrapper = mount(ScoreDisplay, {
      props: {
        correct: 0,
        total: 0,
      },
    })

    expect(wrapper.find('.score').exists()).toBe(false)
  })

  it('should display score text correctly', () => {
    const wrapper = mount(ScoreDisplay, {
      props: {
        correct: 3,
        total: 5,
      },
    })

    expect(wrapper.text()).toContain('3 of 5 correct')
  })

  describe('score color coding', () => {
    it('should show green for >80% score', () => {
      const wrapper = mount(ScoreDisplay, {
        props: {
          correct: 9,
          total: 10, // 90%
        },
      })

      expect(wrapper.find('.score-green').exists()).toBe(true)
    })

    it('should show orange for 70-80% score', () => {
      const wrapper = mount(ScoreDisplay, {
        props: {
          correct: 7,
          total: 10, // 70%
        },
      })

      expect(wrapper.find('.score-orange').exists()).toBe(true)
    })

    it('should show red for <70% score', () => {
      const wrapper = mount(ScoreDisplay, {
        props: {
          correct: 6,
          total: 10, // 60%
        },
      })

      expect(wrapper.find('.score-red').exists()).toBe(true)
    })

    it('should show green at exactly 81%', () => {
      const wrapper = mount(ScoreDisplay, {
        props: {
          correct: 81,
          total: 100,
        },
      })

      expect(wrapper.find('.score-green').exists()).toBe(true)
    })
  })
})
