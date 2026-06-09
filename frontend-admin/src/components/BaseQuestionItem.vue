<script setup lang="ts">
import type { Question } from '@/types'

interface Props {
  question: Question
  selectedValue?: number
}

const props = withDefaults(defineProps<Props>(), {
  selectedValue: undefined,
})

const emit = defineEmits<{
  select: [questionId: number, value: number]
}>()
</script>

<template>
  <div class="question-item">
    <div class="q-header">
      <span v-if="question.category" class="q-tag">{{ question.category }}</span>
      <span class="q-num">Q{{ question.index }}</span>
    </div>
    <p class="q-content">{{ question.content }}</p>
    <div class="q-options">
      <button
        v-for="opt in question.options"
        :key="opt.value"
        :class="['q-option', { selected: selectedValue === opt.value }]"
        @click="emit('select', question.id, opt.value)"
      >
        <span class="radio"><span v-if="selectedValue === opt.value" class="dot"></span></span>
        <span>{{ opt.label }}</span>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.question-item {
  background: $color-bg-card;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: 24px;
}

.q-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  .q-tag {
    font-size: 11px;
    color: $color-primary;
    background: rgba($color-primary, 0.1);
    padding: 2px 8px;
    border-radius: 12px;
  }
  .q-num { font-size: 12px; color: $color-text-secondary; }
}

.q-content {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 16px;
}

.q-options {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.q-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(255,255,255,0.02);
  border: 1px solid $color-border;
  border-radius: $radius-sm;
  color: $color-text;
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s;
  &:hover { border-color: rgba($color-primary, 0.3); }
  &.selected { border-color: $color-primary; background: rgba($color-primary, 0.08); }
}

.radio {
  width: 18px; height: 18px;
  border: 2px solid $color-border;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  .q-option.selected & { border-color: $color-primary; }
}

.dot {
  width: 8px; height: 8px;
  background: $color-primary;
  border-radius: 50%;
}
</style>
