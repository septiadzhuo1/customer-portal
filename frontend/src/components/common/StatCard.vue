<script setup lang="ts">
defineProps<{ label: string; value: string; trend?: string; icon?: any }>();
</script>

<template>
  <div class="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
    <div
      v-if="icon"
      class="w-12 h-12 rounded-full bg-brand/10 text-brand flex items-center justify-center"
    >
      <component :is="icon" class="w-6 h-6" />
    </div>
    <div>
      <p class="text-sm text-slate-500">{{ label }}</p>
      <p class="text-2xl font-semibold text-slate-900">{{ value }}</p>
      <p v-if="trend" class="text-xs text-slate-400 mt-1">{{ trend }}</p>
    </div>
  </div>
</template>

