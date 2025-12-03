<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { useAdminStore } from '../../stores/admin';

const adminStore = useAdminStore();
const search = ref('');

const fetch = () => adminStore.fetchUsers(1, search.value);

const updateRole = (id: string, role: 'CUSTOMER' | 'ADMIN') => {
  adminStore.updateUser(id, { role });
};

const toggleActive = (id: string, isActive: boolean) => {
  adminStore.updateUser(id, { isActive: !isActive });
};

const promoForm = reactive({
  code: '',
  description: '',
  discountType: 'PERCENT' as 'PERCENT' | 'AMOUNT',
  discountValue: 10,
  maxRedeem: 1,
  startsAt: '',
  endsAt: '',
  isActive: true,
});

const promoMessage = ref('');

const createPromo = async () => {
  promoMessage.value = '';
  await adminStore.createPromo({
    code: promoForm.code,
    description: promoForm.description || undefined,
    discountType: promoForm.discountType,
    discountValue: promoForm.discountValue,
    maxRedeem: promoForm.maxRedeem || undefined,
    startsAt: promoForm.startsAt ? new Date(promoForm.startsAt).toISOString() : undefined,
    endsAt: promoForm.endsAt ? new Date(promoForm.endsAt).toISOString() : undefined,
    isActive: promoForm.isActive,
  });
  promoMessage.value = `Promo ${promoForm.code} created`;
  promoForm.code = '';
  promoForm.description = '';
  promoForm.discountValue = 10;
  promoForm.maxRedeem = 1;
  promoForm.startsAt = '';
  promoForm.endsAt = '';
  promoForm.isActive = true;
};

onMounted(fetch);
</script>

<template>
  <div class="space-y-6">
    <div class="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-semibold text-slate-900">Admin • Users</h1>
          <p class="text-sm text-slate-500">Search, filter, and manage user roles.</p>
        </div>
        <div class="flex gap-3">
          <input
            v-model="search"
            placeholder="Search email or name"
            class="rounded-lg border-slate-300"
            @keyup.enter="fetch"
          />
          <button class="px-4 py-2 border border-slate-200 rounded-lg" @click="fetch">Search</button>
        </div>
      </div>

      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-500 border-b">
            <th class="py-3">Email</th>
            <th class="py-3">Name</th>
            <th class="py-3">Role</th>
            <th class="py-3">Status</th>
            <th class="py-3"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in adminStore.users" :key="user.id" class="border-b">
            <td class="py-3 font-medium text-slate-900">{{ user.email }}</td>
            <td class="py-3">
              {{ [user.profile?.firstName, user.profile?.lastName].filter(Boolean).join(' ') || '—' }}
            </td>
            <td class="py-3">
              <select
                :value="user.role"
                class="rounded border-slate-300"
                @change="updateRole(user.id, ($event.target as HTMLSelectElement).value as any)"
              >
                <option value="CUSTOMER">Customer</option>
                <option value="ADMIN">Admin</option>
              </select>
            </td>
            <td class="py-3">
              <span :class="user.isActive ? 'text-emerald-600' : 'text-rose-600'">
                {{ user.isActive ? 'Active' : 'Disabled' }}
              </span>
            </td>
            <td class="py-3 text-right">
              <button class="text-sm text-brand" @click="toggleActive(user.id, user.isActive)">
                {{ user.isActive ? 'Deactivate' : 'Activate' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
      <div>
        <h2 class="text-xl font-semibold text-slate-900">Create promo code</h2>
        <p class="text-sm text-slate-500">
          Admin-only tool to create new promo codes that match backend rules.
        </p>
      </div>
      <form class="grid grid-cols-1 md:grid-cols-2 gap-4" @submit.prevent="createPromo">
        <label class="text-sm text-slate-600">
          Code
          <input v-model="promoForm.code" required class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Description
          <input v-model="promoForm.description" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Type
          <select v-model="promoForm.discountType" class="mt-1 w-full rounded-lg border-slate-300">
            <option value="PERCENT">Percent</option>
            <option value="AMOUNT">Amount</option>
          </select>
        </label>
        <label class="text-sm text-slate-600">
          Value
          <input
            v-model.number="promoForm.discountValue"
            type="number"
            min="0"
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="text-sm text-slate-600">
          Max redeem (optional)
          <input
            v-model.number="promoForm.maxRedeem"
            type="number"
            min="1"
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="text-sm text-slate-600">
          Starts at
          <input
            v-model="promoForm.startsAt"
            type="datetime-local"
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="text-sm text-slate-600">
          Ends at
          <input
            v-model="promoForm.endsAt"
            type="datetime-local"
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="flex items-center gap-2 text-sm text-slate-600 mt-6">
          <input v-model="promoForm.isActive" type="checkbox" class="rounded border-slate-300" />
          Active
        </label>
        <div class="mt-6 flex justify-end md:col-span-2">
          <button type="submit" class="px-4 py-2 bg-brand text-white rounded-lg">
            Create promo
          </button>
        </div>
      </form>
      <p v-if="promoMessage" class="text-sm text-emerald-600">{{ promoMessage }}</p>
    </div>
  </div>
</template>

