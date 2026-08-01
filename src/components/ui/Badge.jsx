import { DEPARTMENT_COLORS } from '../../utils/constants';

export default function Badge({ department }) {
  const colors = DEPARTMENT_COLORS[department] || { bg: 'bg-slate-50', text: 'text-slate-700', dot: 'bg-slate-500' };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${colors.bg} ${colors.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
      {department}
    </span>
  );
}
