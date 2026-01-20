<script setup lang="ts">
import { ref } from 'vue'
import QuestionCard from '@/components/QuestionCard.vue'
import ScoreDisplay from '@/components/ScoreDisplay.vue'
import { useQuiz, shuffleArray } from '@/composables/useQuiz'
import type { Question } from '@/types/quiz'
import questionsData from './questions.json'

// Shuffle questions on app load for random order
const questions = ref<Question[]>(shuffleArray(questionsData as Question[]))

// Initialize quiz state with composable
const {
  currentQuestion,
  correctAnswers,
  totalAnswered,
  hasAnswered,
  isCorrect,
  hasMoreQuestions,
  submitAnswer,
  markAsCorrect,
  nextQuestion,
} = useQuiz(questions.value)

const questionCardRef = ref<InstanceType<typeof QuestionCard>>()

const handleNextQuestion = () => {
  nextQuestion()
  questionCardRef.value?.resetInput()
}
</script>

<template>
  <div class="quiz-container">
    <header class="header">
      <h1>US Civics Quiz</h1>
      <ScoreDisplay :correct="correctAnswers" :total="totalAnswered" />
    </header>

    <QuestionCard
      ref="questionCardRef"
      :question="currentQuestion"
      :has-answered="hasAnswered"
      :is-correct="isCorrect"
      :has-more-questions="hasMoreQuestions"
      @submit-answer="submitAnswer"
      @mark-correct="markAsCorrect"
      @next-question="handleNextQuestion"
    />
  </div>
</template>

<style scoped>
* {
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell',
    'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
}

.quiz-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  gap: 1rem;
}

h1 {
  text-align: center;
  color: white;
  margin: 0;
  flex: 1;
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}
</style>
