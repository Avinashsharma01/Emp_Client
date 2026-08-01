export const DEPARTMENTS = [
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Operations',
  'Product',
];

export const DEPARTMENT_COLORS = {
  Engineering: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  Design: { bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-500' },
  Marketing: { bg: 'bg-orange-50', text: 'text-orange-700', dot: 'bg-orange-500' },
  Sales: { bg: 'bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
  HR: { bg: 'bg-pink-50', text: 'text-pink-700', dot: 'bg-pink-500' },
  Finance: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  Operations: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
  Product: { bg: 'bg-indigo-50', text: 'text-indigo-700', dot: 'bg-indigo-500' },
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

export const getInitials = (firstName, lastName) => {
  return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
};
