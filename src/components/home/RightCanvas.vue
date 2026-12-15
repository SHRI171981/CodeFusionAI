<template>
  <MultiCard class="self-start p-5">
    <h3 class="!text-left !text-xl">Problem bank</h3>

    <div class="mt-4 mb-5">
      <span class="text-5xl font-bold">{{ total }}</span>
      <span class="ml-2 text-sm opacity-70">problems to practise</span>
    </div>

    <ul class="grid gap-4">
      <li v-for="level in levels" :key="level">
        <div class="flex items-center justify-between mb-1">
          <span class="px-3 py-0.5 text-xs font-semibold rounded-full" :class="badgeClass[level]">{{ level }}</span>
          <span class="font-semibold">{{ count(level) }}</span>
        </div>
        <div class="h-2 overflow-hidden rounded-full bg-gray-300 dark:bg-gray-600">
          <div class="h-full rounded-full transition-all" :class="barClass[level]" :style="{ width: percent(level) + '%' }"></div>
        </div>
      </li>
    </ul>

    <button
      class="w-full mt-6 py-2 font-semibold text-white rounded-xl bg-blue-800 transition hover:bg-blue-700"
      @click="router.push('/questions')"
    >
      Start practising
    </button>
  </MultiCard>
</template>

<script setup>
import MultiCard from '@/components/UI/MultiCard.vue';
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useQuestionsStore } from '@/stores/questionsStore';
import { badgeClass, barClass } from '@/utils/difficulty';

const router = useRouter();
const store = useQuestionsStore();
const levels = ['Easy', 'Medium', 'Hard'];

const total = computed(() => store.questions.length);
const count = (level) => store.questions.filter((q) => q.difficulty_level === level).length;
const percent = (level) => (total.value ? Math.round((count(level) / total.value) * 100) : 0);
</script>
