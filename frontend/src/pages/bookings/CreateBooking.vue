<script setup lang="ts">
import { useBookingStore } from '../../stores/bookings';
import { reactive, ref } from 'vue';
const bookingStore = useBookingStore();

const createForm = reactive({
  title: '',
  description: '',
  startsAt: '',
  endsAt: '',
  total: 500000,
  promoCode: '',
});

const creating = ref(false);
const createMessage = ref('');

const createBooking = async () => {
  creating.value = true;
  createMessage.value = '';
  try {
    await bookingStore.createBooking({
      title: createForm.title,
      description: createForm.description || undefined,
      startsAt: new Date(createForm.startsAt).toISOString(),
      endsAt: new Date(createForm.endsAt).toISOString(),
      total: createForm.total,
      promoCode: createForm.promoCode || undefined,
    });
    createMessage.value = 'Booking created, and invoice generated.';
    createForm.title = '';
    createForm.description = '';
    createForm.startsAt = '';
    createForm.endsAt = '';
    createForm.total = 500000;
    createForm.promoCode = '';
  } finally {
    creating.value = false;
  }
};
</script>
<template>
    <div class="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <h2 class="text-lg font-semibold text-slate-900">Create booking</h2>
      <p class="text-sm text-slate-500">
        Creating a booking here will automatically generate a matching invoice using the backend rules.
      </p>
      <form class="grid grid-cols-1 md:grid-cols-2 gap-4" @submit.prevent="createBooking">
        <label class="text-sm text-slate-600">
          Title
          <input v-model="createForm.title" required class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Description
          <input v-model="createForm.description" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Starts at
          <input
            v-model="createForm.startsAt"
            type="datetime-local"
            required
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="text-sm text-slate-600">
          Ends at
          <input
            v-model="createForm.endsAt"
            type="datetime-local"
            required
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="text-sm text-slate-600">
          Total (IDR)
          <input
            v-model.number="createForm.total"
            type="number"
            min="0"
            required
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="text-sm text-slate-600">
          Promo code (optional)
          <input v-model="createForm.promoCode" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <div class="mt-6 flex justify-end md:col-span-2">
          <button
            type="submit"
            class="px-4 py-2 bg-brand text-white rounded-lg"
            :disabled="creating"
          >
            {{ creating ? 'Creating…' : 'Create booking' }}
          </button>
        </div>
      </form>
      <p v-if="createMessage" class="text-sm text-emerald-600">{{ createMessage }}</p>
    </div>
</template>