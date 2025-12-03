<script setup lang="ts">
import { ref } from 'vue';
import api from '../../api/http';
import { formatCurrency } from '../../utils/formatters';

const code = ref('');
const total = ref(1000000);
const result = ref<null | {
  promo: { code: string; description?: string };
  discount: number;
  discountedTotal: number;
}>(null);
const message = ref('');

const applyPromo = async () => {
  message.value = '';
  result.value = null;
  try {
    const { data } = await api.post('/promos/apply', {
      code: code.value,
      total: total.value,
    });
    result.value = data;
  } catch (error: any) {
    message.value = error.response?.data?.message ?? 'Unable to validate promo';
  }
};
</script>

<template>
  <div class="bg-white rounded-xl border border-slate-200 p-6 space-y-4 max-w-xl">
    <div>
      <h1 class="text-2xl font-semibold text-slate-900">Promo Codes</h1>
      <p class="text-sm text-slate-500">Validate and preview discounts before applying them.</p>
    </div>
    <form class="space-y-4" @submit.prevent="applyPromo">
      <label class="text-sm text-slate-600">
        Promo code
        <input v-model="code" class="mt-1 w-full rounded-lg border-slate-300" required />
      </label>
      <label class="text-sm text-slate-600">
        Cart total
        <input
          v-model.number="total"
          type="number"
          min="0"
          class="mt-1 w-full rounded-lg border-slate-300"
          required
        />
      </label>
      <button type="submit" class="w-full bg-brand text-white py-2 rounded-lg font-medium">
        Validate
      </button>
    </form>
    <p v-if="message" class="text-sm text-rose-600">{{ message }}</p>
    <div v-if="result" class="rounded-lg bg-slate-50 p-4 space-y-2 text-sm text-slate-700">
      <p class="font-semibold text-slate-900">Promo {{ result.promo.code }} applied!</p>
      <p>Discount: {{ formatCurrency(result.discount) }}</p>
      <p>Total after discount: {{ formatCurrency(result.discountedTotal) }}</p>
    </div>
  </div>
</template>

