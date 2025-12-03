export type Role = 'CUSTOMER' | 'ADMIN';

export interface Profile {
  id: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface Address {
  id: string;
  label?: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postal?: string;
  country: string;
  isDefault: boolean;
}

export interface User {
  id: string;
  email: string;
  role: Role;
  isActive: boolean;
  profile?: Profile;
  addresses?: Address[];
  createdAt: string;
}

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface Booking {
  id: string;
  reference: string;
  title: string;
  description?: string;
  status: BookingStatus;
  startsAt: string;
  endsAt: string;
  total: number;
  promo?: Promo;
}

export type InvoiceStatus = 'PENDING' | 'PAID' | 'OVERDUE';

export interface Invoice {
  id: string;
  number: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issuedAt: string;
  paidAt?: string;
  pdfUrl?: string;
}

export type NotificationType = 'SYSTEM' | 'BOOKING' | 'PAYMENT' | 'PROMO';

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  read: boolean;
  createdAt: string;
}

export interface Promo {
  id: string;
  code: string;
  description?: string;
  discountType: string;
  discountValue: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
  };
}

