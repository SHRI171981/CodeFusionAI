<template>
  <div class="flex flex-col w-full p-4" >
      <h1 class="mt-8">
        Welcome
      </h1>
      <p class="mt-2 text-center opacity-70">
        Practise problems, ask the AI for help and keep learning.
      </p>
      <div class="h-auto mt-10">
        <h3 class="text-center text-2xl ">Search Something</h3>
        <SearchBox class="mt-5 w-full" @search="askAI">
          <template #symbol>
            <Search/>
          </template>
        </SearchBox>
      </div>
      <div class="flex mt-8">
        <LowerCanvas/>
      </div>
  </div>
</template>

<script setup>
import { Search } from 'lucide-vue-next';
import LowerCanvas from '@/components/home/LowerCanvas.vue';
import SearchBox from '@/components/UI/SearchBox.vue';
import { useRouter } from 'vue-router';
import { useChatStore } from '@/stores/chatStore';

const router = useRouter();
const chatStore = useChatStore();

// Send the typed question to the AI chat and open it
const askAI = (message) => {
  chatStore.startNewChat();
  chatStore.sendMessage(message);
  router.push('/chat');
};
</script>
