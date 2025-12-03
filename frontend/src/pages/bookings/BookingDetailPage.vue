<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useBookingStore } from '../../stores/bookings';
import StatusBadge from '../../components/common/StatusBadge.vue';
import { formatCurrency, formatDateTime } from '../../utils/formatters';

const route = useRoute();
const router = useRouter();
const bookingStore = useBookingStore();
const loading = ref(false);

const bookingId = ref(route.params.id as string);

watch(
  () => route.params.id,
  (value) => {
    bookingId.value = value as string;
    fetchBooking();
  },
);

const fetchBooking = async () => {
  await bookingStore.fetchBooking(bookingId.value);
};

const cancelBooking = async () => {
  loading.value = true;
  await bookingStore.cancelBooking(bookingId.value, 'Cancelled via portal');
  loading.value = false;
};

onMounted(fetchBooking);
</script>

<template>
  <div v-if="bookingStore.current" class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-slate-500">Booking reference</p>
        <h1 class="text-2xl font-semibold text-slate-900">
          {{ bookingStore.current.reference }}
        </h1>
      </div>
      <div class="flex items-center gap-3">
        <StatusBadge :status="bookingStore.current.status" />
        <button
          v-if="['PENDING', 'CONFIRMED'].includes(bookingStore.current.status)"
          class="px-4 py-2 border border-slate-200 rounded-lg text-sm"
          @click="cancelBooking"
          :disabled="loading"
        >
          {{ loading ? 'Cancelling...' : 'Cancel booking' }}
        </button>
        <button class="px-4 py-2 bg-slate-900 text-white rounded-lg" @click="router.back()">
          Back
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-slate-200 rounded-xl p-6">
      <div>
        <p class="text-sm text-slate-500">Title</p>
        <p class="text-lg font-semibold text-slate-900">{{ bookingStore.current.title }}</p>
        <p class="text-sm text-slate-500 mt-2">
          {{ bookingStore.current.description || 'No description' }}
        </p>
      </div>
      <div>
        <p class="text-sm text-slate-500">Schedule</p>
        <p class="text-lg font-semibold text-slate-900">
          {{ formatDateTime(bookingStore.current.startsAt) }}
        </p>
        <p class="text-sm text-slate-500">Ends {{ formatDateTime(bookingStore.current.endsAt) }}</p>
      </div>
      <div>
        <p class="text-sm text-slate-500">Total</p>
        <p class="text-lg font-semibold text-slate-900">
          {{ formatCurrency(bookingStore.current.total) }}
        </p>
      </div>
      <div>
        <p class="text-sm text-slate-500">Promo</p>
        <p class="text-lg font-semibold text-slate-900">
          {{ bookingStore.current.promo?.code ?? 'No promo applied' }}
        </p>
      </div>
    </div>
  </div>
  <p v-else class="text-sm text-slate-500">Loading booking...</p>
</template>

