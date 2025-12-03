import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const AppLayout = () => import('../layouts/AppLayout.vue');
const AuthLayout = () => import('../layouts/AuthLayout.vue');

const DashboardPage = () => import('../pages/dashboard/DashboardPage.vue');
const ProfilePage = () => import('../pages/profile/ProfilePage.vue');
const BookingsPage = () => import('../pages/bookings/BookingsPage.vue');
const BookingDetailPage = () => import('../pages/bookings/BookingDetailPage.vue');
const CreateBookingPage = () => import('../pages/bookings/CreateBooking.vue');
const InvoicesPage = () => import('../pages/invoices/InvoicesPage.vue');
const NotificationsPage = () => import('../pages/notifications/NotificationsPage.vue');
const PromoPage = () => import('../pages/promos/PromoPage.vue');
const AdminUsersPage = () => import('../pages/admin/AdminUsersPage.vue');

const LoginPage = () => import('../pages/auth/LoginPage.vue');
const RegisterPage = () => import('../pages/auth/RegisterPage.vue');
const ForgotPasswordPage = () => import('../pages/auth/ForgotPasswordPage.vue');
const ResetPasswordPage = () => import('../pages/auth/ResetPasswordPage.vue');

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: AppLayout,
      meta: { requiresAuth: true },
      children: [
        { path: '', name: 'dashboard', component: DashboardPage },
        { path: 'profile', name: 'profile', component: ProfilePage },
        { path: 'bookings', name: 'bookings', component: BookingsPage },
        { path: 'bookings/create', name: 'create-booking', component: CreateBookingPage },
        { path: 'bookings/:id', name: 'booking-detail', component: BookingDetailPage, props: true },
        { path: 'invoices', name: 'invoices', component: InvoicesPage },
        { path: 'notifications', name: 'notifications', component: NotificationsPage },
        { path: 'promos', name: 'promos', component: PromoPage },
        {
          path: 'admin/users',
          name: 'admin-users',
          component: AdminUsersPage,
          meta: { roles: ['ADMIN'] },
        },
      ],
    },
    {
      path: '/auth',
      component: AuthLayout,
      meta: { requiresGuest: true },
      children: [
        { path: '', redirect: { name: 'login' } },
        { path: 'login', name: 'login', component: LoginPage },
        { path: 'register', name: 'register', component: RegisterPage },
        { path: 'forgot-password', name: 'forgot-password', component: ForgotPasswordPage },
        { path: 'reset-password', name: 'reset-password', component: ResetPasswordPage },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: { name: 'dashboard' } },
  ],
});

router.beforeEach(async (to, _from, next) => {
  const auth = useAuthStore();
  if (!auth.isHydrated) {
    await auth.hydrate();
  }

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.fullPath } });
  }

  if (to.meta.requiresGuest && auth.isAuthenticated) {
    return next({ name: 'dashboard' });
  }

  if (Array.isArray(to.meta.roles) && auth.user && !to.meta.roles.includes(auth.user.role)) {
    return next({ name: 'dashboard' });
  }

  return next();
});

export default router;

