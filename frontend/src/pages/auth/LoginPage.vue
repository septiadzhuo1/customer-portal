<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const email = ref('');
const password = ref('');
const errorMessage = ref('');
const auth = useAuthStore();
const router = useRouter();
const route = useRoute();

const onSubmit = async () => {
  errorMessage.value = '';
  try {
    await auth.login(email.value, password.value);
    const redirect = (route.query.redirect as string) ?? '/';
    router.push(redirect);
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message ?? 'Unable to login. Please try again.';
  }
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
    <div>
      <label class="text-sm font-medium text-slate-700">Password</label>
      <input
        v-model="password"
        type="password"
        required
        class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
      />
    </div>
    <p v-if="errorMessage" class="text-sm text-rose-600">{{ errorMessage }}</p>
    <button
      type="submit"
      class="w-full bg-brand text-white py-2.5 rounded-lg font-medium flex items-center justify-center gap-2"
      :disabled="auth.loading"
    >
      <span v-if="auth.loading">Signing in...</span>
      <span v-else>Sign in</span>
    </button>
    <div class="text-sm flex justify-between">
      <RouterLink :to="{ name: 'register' }" class="text-brand hover:underline">
        Create account
      </RouterLink>
      <RouterLink :to="{ name: 'forgot-password' }" class="text-brand hover:underline">
        Forgot password?
      </RouterLink>
    </div>
  </form>
</template>

