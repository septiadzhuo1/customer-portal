<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';

const email = ref('');
const message = ref('');
const auth = useAuthStore();

const onSubmit = async () => {
  message.value = '';
  await auth.forgotPassword(email.value);
  message.value = 'If this account exists, we sent a reset link.';
};
</script>

<template>
  <form class="space-y-4" @submit.prevent="onSubmit">
    <div>
      <label class="text-sm font-medium text-slate-700">Email</label>
      <input
        v-model="email"
        type="email"
        required
        class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
      />
    </div>
    <p v-if="message" class="text-sm text-emerald-600">{{ message }}</p>
    <button type="submit" class="w-full bg-brand text-white py-2.5 rounded-lg font-medium">
      Send reset link
    </button>
    <RouterLink :to="{ name: 'login' }" class="text-sm text-brand hover:underline">
      Back to login
    </RouterLink>
  </form>
</template>

