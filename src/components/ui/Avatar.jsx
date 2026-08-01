import { getInitials } from '../../utils/constants';

const colorMap = [
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-pink-100 text-pink-700',
  'bg-indigo-100 text-indigo-700',
  'bg-teal-100 text-teal-700',
  'bg-rose-100 text-rose-700',
];

const sizes = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-lg',
  xl: 'h-20 w-20 text-2xl',
};

export default function Avatar({ firstName, lastName, size = 'md' }) {
  const initials = getInitials(firstName, lastName);
  const colorIndex = (firstName?.charCodeAt(0) || 0) % colorMap.length;

  return (
    <div
      className={`
        ${sizes[size]} ${colorMap[colorIndex]}
        rounded-full flex items-center justify-center font-semibold select-none shrink-0
      `}
    >
      {initials}
    </div>
  );
}
