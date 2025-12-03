<script setup lang="ts">
import { ref } from 'vue';
import AppSidebar from '../components/layout/AppSidebar.vue';
import AppHeader from '../components/layout/AppHeader.vue';

const collapsed = ref(false);
const toggleSidebar = () => {
  collapsed.value = !collapsed.value;
};
</script>

<template>
  <div class="min-h-screen flex bg-slate-100">
    <AppSidebar :collapsed="collapsed" />
    <div class="flex-1 flex flex-col">
      <AppHeader @toggle-sidebar="toggleSidebar" />
      <main class="flex-1 p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>

