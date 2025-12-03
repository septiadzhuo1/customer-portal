<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
});
const errorMessage = ref('');
const auth = useAuthStore();
const router = useRouter();

const onSubmit = async () => {
  errorMessage.value = '';
  try {
    await auth.register(form.value);
    router.push('/');
  } catch (error: any) {
    errorMessage.value = error.response?.data?.message ?? 'Unable to register.';
  }
};
</script>

<template>
  <form class="space-y-4" @submit.prevent="onSubmit">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="text-sm font-medium text-slate-700">First name</label>
        <input
          v-model="form.firstName"
          class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
        />
      </div>
      <div>
        <label class="text-sm font-medium text-slate-700">Last name</label>
        <input
          v-model="form.lastName"
          class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
        />
      </div>
    </div>
    <div>
      <label class="text-sm font-medium text-slate-700">Email</label>
      <input
        v-model="form.email"
        type="email"
        required
        class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
      />
    </div>
    <div>
      <label class="text-sm font-medium text-slate-700">Password</label>
      <input
        v-model="form.password"
        type="password"
        minlength="8"
        required
        class="mt-1 w-full rounded-lg border-slate-300 focus:border-brand focus:ring-brand"
      />
    </div>
    <p v-if="errorMessage" class="text-sm text-rose-600">{{ errorMessage }}</p>
    <button
      type="submit"
      class="w-full bg-brand text-white py-2.5 rounded-lg font-medium"
      :disabled="auth.loading"
    >
      {{ auth.loading ? 'Creating account...' : 'Create account' }}
    </button>
    <p class="text-sm text-center">
      Already have an account?
      <RouterLink :to="{ name: 'login' }" class="text-brand hover:underline">Sign in</RouterLink>
    </p>
  </form>
</template>

