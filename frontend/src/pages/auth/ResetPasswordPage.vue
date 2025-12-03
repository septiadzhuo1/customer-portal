<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const token = ref('');
const newPassword = ref('');
const message = ref('');
const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

if (route.query.token) {
  token.value = route.query.token as string;
}

const onSubmit = async () => {
  await auth.resetPassword(token.value, newPassword.value);
  message.value = 'Password updated! Redirecting to login...';
  setTimeout(() => router.push({ name: 'login' }), 1500);
};
</script>

<template>
  <form class="space-y-4" @submit.prevent="onSubmit">
    <div>
      <label class="text-sm font-medium text-slate-700">Reset token</label>
      <input
        v-model="token"
        required
        class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
      />
    </div>
    <div>
      <label class="text-sm font-medium text-slate-700">New password</label>
      <input
        v-model="newPassword"
        type="password"
        minlength="8"
        required
        class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
      />
    </div>
    <p v-if="message" class="text-sm text-emerald-600">{{ message }}</p>
    <button type="submit" class="w-full bg-brand text-white py-2.5 rounded-lg font-medium">
      Update password
    </button>
  </form>
</template>

