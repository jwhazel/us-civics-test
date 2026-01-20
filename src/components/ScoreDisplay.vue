<script setup lang="ts">
import { computed } from 'vue'
import type { ScoreColor } from '@/types/quiz'

interface Props {
  correct: number
  total: number
}

const props = defineProps<Props>()

const scoreColor = computed<ScoreColor>(() => {
  if (props.total === 0) return ''
  const percentage = (props.correct / props.total) * 100
  if (percentage > 80) return 'score-green'
  if (percentage >= 70) return 'score-orange'
  return 'score-red'
})
</script>

<template>
  <div v-if="total > 0" class="score" :class="scoreColor">{{ correct }} of {{ total }} correct</div>
</template>

<style scoped>
.score {
  font-size: 0.95rem;
  font-weight: 600;
  padding: 0.625rem 1.25rem;
  border-radius: 9999px;
  background-color: white;
  box-shadow:
    0 4px 6px -1px rgb(0 0 0 / 0.1),
    0 2px 4px -2px rgb(0 0 0 / 0.1);
  white-space: nowrap;
}

.score-green {
  color: #10b981;
  background-color: #d1fae5;
}

.score-orange {
  color: #f59e0b;
  background-color: #fef3c7;
}

.score-red {
  color: #ef4444;
  background-color: #fee2e2;
}
</style>
