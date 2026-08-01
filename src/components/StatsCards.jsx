import { Users, Building2, TrendingUp, UserPlus } from 'lucide-react';
import { formatCurrency } from '../utils/constants';

export default function StatsCards({ employees }) {
  const totalEmployees = employees.length;
  const departments = new Set(employees.map((e) => e.department)).size;
  const avgSalary = totalEmployees > 0
    ? employees.reduce((sum, e) => sum + e.salary, 0) / totalEmployees
    : 0;

  const thisMonth = employees.filter((e) => {
    const joined = new Date(e.dateOfJoining);
    const now = new Date();
    return joined.getMonth() === now.getMonth() && joined.getFullYear() === now.getFullYear();
  }).length;

  const stats = [
    { label: 'Total Employees', value: totalEmployees, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Departments', value: departments, icon: Building2, color: 'text-purple-600 bg-purple-50' },
    { label: 'Avg. Salary', value: formatCurrency(avgSalary), icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Joined This Month', value: thisMonth, icon: UserPlus, color: 'text-amber-600 bg-amber-50' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl border border-border p-5 hover:shadow-sm transition-shadow"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-text-secondary">{stat.label}</span>
            <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${stat.color}`}>
              <stat.icon className="h-4.5 w-4.5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
