<script setup lang="ts">
const props = defineProps<{ status: string }>();

const colors: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  completed: 'bg-blue-100 text-blue-700',
  cancelled: 'bg-rose-100 text-rose-700',
  paid: 'bg-emerald-100 text-emerald-700',
  overdue: 'bg-rose-100 text-rose-700',
};

const style = colors[props.status.toLowerCase()] ?? 'bg-slate-100 text-slate-700';
</script>

<template>
  <span class="px-2.5 py-1 text-xs font-medium rounded-full uppercase tracking-wide" :class="style">
    {{ status }}
  </span>
</template>

