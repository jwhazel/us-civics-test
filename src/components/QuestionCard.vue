<script setup lang="ts">
import { ref } from 'vue'
import type { Question } from '@/types/quiz'

interface Props {
  question: Question
  hasAnswered: boolean
  isCorrect: boolean
  hasMoreQuestions?: boolean
}

interface Emits {
  (e: 'submit-answer', answer: string): void
  (e: 'mark-correct'): void
  (e: 'next-question'): void
}

const props = withDefaults(defineProps<Props>(), {
  hasMoreQuestions: true,
})
const emit = defineEmits<Emits>()

const userAnswer = ref('')
const showHint = ref(false)

const submitAnswer = () => {
  emit('submit-answer', userAnswer.value)
}

const toggleHint = () => {
  showHint.value = !showHint.value
}

const handleMarkCorrect = () => {
  emit('mark-correct')
}

const handleNext = () => {
  emit('next-question')
  userAnswer.value = ''
  showHint.value = false
}

defineExpose({
  resetInput: () => {
    userAnswer.value = ''
    showHint.value = false
  },
})
</script>

<template>
  <div class="question-card">
    <p class="category">{{ question.category }}</p>
    <h2>{{ question.question }}</h2>

    <div class="answer-section">
      <input
        v-model="userAnswer"
        type="text"
        placeholder="Type your answer here"
        :disabled="hasAnswered"
        @keyup.enter="!hasAnswered && submitAnswer()"
      />
      <button @click="submitAnswer" :disabled="hasAnswered">Answer</button>
    </div>

    <div class="hint-section">
      <button @click="toggleHint" class="hint-button">
        {{ showHint ? 'Hide Hint' : 'Hint' }}
      </button>
      <div v-if="showHint" class="hint-content">
        {{ question.hint }}
      </div>
    </div>

    <div v-if="hasAnswered" class="result">
      <div class="result-header">
        <p :class="isCorrect ? 'correct' : 'incorrect'">
          {{ isCorrect ? '✓ Correct!' : '✗ Incorrect' }}
        </p>
        <button v-if="!isCorrect" @click="handleMarkCorrect" class="mark-correct-button">
          Mark as correct
        </button>
      </div>
      <div class="correct-answers">
        <p><strong>Accepted answers:</strong></p>
        <ul>
          <li v-for="(answer, index) in question.answers" :key="index">
            {{ answer }}
          </li>
        </ul>
      </div>
    </div>

    <button @click="handleNext" class="next-button" :disabled="!hasMoreQuestions">Next</button>
  </div>
</template>

<style scoped>
.question-card {
  position: relative;
  background: white;
  border-radius: 1rem;
  padding: 2.5rem;
  padding-bottom: 5.5rem;
  box-shadow:
    0 20px 25px -5px rgb(0 0 0 / 0.1),
    0 8px 10px -6px rgb(0 0 0 / 0.1);
}

.category {
  color: #6b7280;
  font-size: 0.875rem;
  margin: 0 0 0.75rem 0;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

h2 {
  color: #111827;
  margin: 0 0 2rem 0;
  font-size: 1.875rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.5px;
}

.answer-section {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

input {
  flex: 1;
  padding: 0.875rem 1rem;
  font-size: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  transition: all 0.2s;
  color: #111827;
}

input::placeholder {
  color: #9ca3af;
}

input:focus {
  outline: none;
  border-color: #8b5cf6;
  box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1);
}

input:disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

button {
  padding: 0.875rem 1.75rem;
  font-size: 1rem;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow:
    0 4px 6px -1px rgb(0 0 0 / 0.1),
    0 2px 4px -2px rgb(0 0 0 / 0.1);
}

button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow:
    0 10px 15px -3px rgb(0 0 0 / 0.1),
    0 4px 6px -4px rgb(0 0 0 / 0.1);
}

button:active:not(:disabled) {
  transform: translateY(0);
}

button:disabled {
  background: #d1d5db;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.result {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #e5e7eb;
}

.result-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.correct {
  color: #10b981;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
}

.incorrect {
  color: #ef4444;
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
}

.mark-correct-button {
  padding: 0.625rem 1.25rem;
  font-size: 0.875rem;
  background: #3b82f6;
}

.mark-correct-button:hover:not(:disabled) {
  background: #2563eb;
}

.correct-answers {
  background: #f9fafb;
  padding: 1.25rem;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
}

.correct-answers p {
  margin: 0 0 0.75rem 0;
  color: #374151;
  font-weight: 600;
  font-size: 0.95rem;
}

.correct-answers ul {
  margin: 0;
  padding-left: 1.5rem;
}

.correct-answers li {
  margin: 0.5rem 0;
  color: #6b7280;
  line-height: 1.6;
}

.hint-section {
  margin-bottom: 1.5rem;
}

.hint-button {
  background: #3b82f6;
  padding: 0.75rem 1.5rem;
  font-size: 0.9375rem;
}

.hint-button:hover:not(:disabled) {
  background: #2563eb;
}

.hint-content {
  margin-top: 0.75rem;
  padding: 1rem 1.25rem;
  background: #fef3c7;
  border-left: 4px solid #f59e0b;
  border-radius: 0.5rem;
  color: #92400e;
  font-size: 0.9375rem;
  line-height: 1.6;
}

.next-button {
  position: absolute;
  bottom: 2.5rem;
  right: 2.5rem;
  padding: 0.875rem 2rem;
}
</style>
