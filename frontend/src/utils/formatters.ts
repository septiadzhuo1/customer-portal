import dayjs from 'dayjs';

export const formatCurrency = (value: number, currency = 'IDR') =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);

export const formatDateTime = (value: string | Date) =>
  dayjs(value).format('DD MMM YYYY HH:mm');

export const formatDate = (value: string | Date) => dayjs(value).format('DD MMM YYYY');

