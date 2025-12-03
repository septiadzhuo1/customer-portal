<script setup lang="ts">
import { reactive, watch } from 'vue';
import { useAuthStore } from '../../stores/auth';

const auth = useAuthStore();

const profileForm = reactive({
  firstName: auth.user?.profile?.firstName ?? '',
  lastName: auth.user?.profile?.lastName ?? '',
  phone: auth.user?.profile?.phone ?? '',
  avatarUrl: auth.user?.profile?.avatarUrl ?? '',
});

const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
});

const addressForm = reactive({
  label: '',
  line1: '',
  line2: '',
  city: '',
  state: '',
  postal: '',
  country: '',
  isDefault: false,
});

watch(
  () => auth.user,
  (user) => {
    profileForm.firstName = user?.profile?.firstName ?? '';
    profileForm.lastName = user?.profile?.lastName ?? '';
    profileForm.phone = user?.profile?.phone ?? '';
    profileForm.avatarUrl = user?.profile?.avatarUrl ?? '';
  },
  { immediate: true },
);

const saveProfile = async () => {
  await auth.updateProfile({ ...profileForm });
};

const changePassword = async () => {
  await auth.changePassword(passwordForm.currentPassword, passwordForm.newPassword);
  passwordForm.currentPassword = '';
  passwordForm.newPassword = '';
};

const addAddress = async () => {
  await auth.createAddress({ ...addressForm });
  Object.assign(addressForm, {
    label: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    postal: '',
    country: '',
    isDefault: false,
  });
};

const removeAddress = async (id: string) => {
  await auth.deleteAddress(id);
};
</script>

<template>
  <div class="space-y-8">
    <section class="bg-white rounded-xl border border-slate-200 p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="text-xl font-semibold text-slate-900">Profile</h2>
          <p class="text-sm text-slate-500">Update personal details</p>
        </div>
        <button class="px-4 py-2 bg-brand text-white rounded-lg" @click="saveProfile">Save</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label class="text-sm text-slate-600">
          First name
          <input v-model="profileForm.firstName" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Last name
          <input v-model="profileForm.lastName" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Phone
          <input v-model="profileForm.phone" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Avatar URL
          <input v-model="profileForm.avatarUrl" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
      </div>
    </section>

    <section class="bg-white rounded-xl border border-slate-200 p-6">
      <h2 class="text-xl font-semibold text-slate-900 mb-4">Change password</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label class="text-sm text-slate-600">
          Current password
          <input
            v-model="passwordForm.currentPassword"
            type="password"
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
        <label class="text-sm text-slate-600">
          New password
          <input
            v-model="passwordForm.newPassword"
            type="password"
            class="mt-1 w-full rounded-lg border-slate-300"
          />
        </label>
      </div>
      <button class="mt-4 px-4 py-2 border border-slate-200 rounded-lg" @click="changePassword">
        Update password
      </button>
    </section>

    <section class="bg-white rounded-xl border border-slate-200 p-6">
      <div class="flex items-center justify-between mb-4">
        <div>
          <h2 class="text-xl font-semibold text-slate-900">Addresses</h2>
          <p class="text-sm text-slate-500">Manage saved locations</p>
        </div>
        <button class="px-4 py-2 border border-slate-200 rounded-lg" @click="addAddress">
          Add address
        </button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <label class="text-sm text-slate-600">
          Label
          <input v-model="addressForm.label" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Line 1
          <input v-model="addressForm.line1" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Line 2
          <input v-model="addressForm.line2" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          City
          <input v-model="addressForm.city" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          State
          <input v-model="addressForm.state" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Postal
          <input v-model="addressForm.postal" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="text-sm text-slate-600">
          Country
          <input v-model="addressForm.country" class="mt-1 w-full rounded-lg border-slate-300" />
        </label>
        <label class="flex items-center gap-2 text-sm text-slate-600 mt-6">
          <input v-model="addressForm.isDefault" type="checkbox" class="rounded border-slate-300" />
          Use as default
        </label>
      </div>

      <div class="space-y-3">
        <div
          v-for="address in auth.user?.addresses ?? []"
          :key="address.id"
          class="border border-slate-200 rounded-lg p-4 flex items-center justify-between"
        >
          <div>
            <p class="font-medium text-slate-900">
              {{ address.label || 'Address' }}
              <span v-if="address.isDefault" class="text-xs text-emerald-600">(Default)</span>
            </p>
            <p class="text-sm text-slate-500">
              {{ address.line1 }}, {{ address.city }}, {{ address.country }}
            </p>
          </div>
          <button class="text-sm text-rose-600" @click="removeAddress(address.id)">Remove</button>
        </div>
      </div>
    </section>
  </div>
</template>

