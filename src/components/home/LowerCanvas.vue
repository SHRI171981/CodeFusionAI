<template>
  <MultiCard class="w-full p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="!text-left !text-xl">Featured problems</h3>
      <button class="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400" @click="router.push('/questions')">
        View all {{ store.questions.length }} &rarr;
      </button>
    </div>

    <div class="grid gap-3">
      <button
        v-for="(q, i) in featured"
        :key="q.id"
        class="flex items-center gap-4 w-full px-4 py-3 text-left rounded-xl bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-gray-700"
        @click="open(q.title)"
      >
        <span class="flex items-center justify-center w-8 h-8 shrink-0 text-sm font-semibold rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          {{ i + 1 }}
        </span>
        <span class="min-w-0 flex-1">
          <span class="block font-semibold truncate">{{ q.title }}</span>
          <span class="block text-sm truncate opacity-70">{{ q.description }}</span>
        </span>
        <span class="px-3 py-1 text-xs font-semibold rounded-full shrink-0" :class="badgeClass[q.difficulty_level]">
          {{ q.difficulty_level }}
        </span>
      </button>
    </div>
  </MultiCard>
</template>

<script setup>
import MultiCard from '@/components/UI/MultiCard.vue';
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useQuestionsStore } from '@/stores/questionsStore';
import { badgeClass } from '@/utils/difficulty';

const router = useRouter();
const store = useQuestionsStore();
const featured = computed(() => store.questions.slice(0, 5));

onMounted(() => {
  if (store.questions.length === 0) store.fetchQuestions();
});

const open = (title) => {
  store.selectQuestion(title);
  router.push('/questions');
};
</script>
