<script setup lang="ts">
import { onMounted } from 'vue';
import StatusBadge from '../../components/common/StatusBadge.vue';
import { useInvoiceStore } from '../../stores/invoices';
import { formatCurrency, formatDate } from '../../utils/formatters';

const invoiceStore = useInvoiceStore();

onMounted(() => {
  invoiceStore.fetchInvoices();
});
</script>

<template>
  <div class="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900">Invoices</h1>
        <p class="text-sm text-slate-500">Download and view billing history</p>
      </div>
    </div>

    <table class="w-full text-sm">
      <thead>
        <tr class="text-left text-slate-500 border-b">
          <th class="py-3">Number</th>
          <th class="py-3">Amount</th>
          <th class="py-3">Issued</th>
          <th class="py-3">Status</th>
          <th class="py-3"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="invoice in invoiceStore.items" :key="invoice.id" class="border-b">
          <td class="py-3 font-medium text-slate-900">{{ invoice.number }}</td>
          <td class="py-3">{{ formatCurrency(invoice.amount) }}</td>
          <td class="py-3">{{ formatDate(invoice.issuedAt) }}</td>
          <td class="py-3"><StatusBadge :status="invoice.status" /></td>
          <td class="py-3 text-right">
            <button class="text-sm text-brand" @click="invoiceStore.downloadInvoice(invoice.id)">
              Download PDF
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

