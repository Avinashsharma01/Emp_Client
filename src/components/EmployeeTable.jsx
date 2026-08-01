import { Eye, Pencil, Trash2 } from 'lucide-react';
import Avatar from './ui/Avatar';
import Badge from './ui/Badge';
import { formatCurrency, formatDate } from '../utils/constants';

export default function EmployeeTable({ employees, onView, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-slate-50/50">
              <th className="text-left px-5 py-3.5 font-medium text-text-secondary">Employee</th>
              <th className="text-left px-5 py-3.5 font-medium text-text-secondary">Department</th>
              <th className="text-left px-5 py-3.5 font-medium text-text-secondary hidden lg:table-cell">Designation</th>
              <th className="text-left px-5 py-3.5 font-medium text-text-secondary hidden md:table-cell">Salary</th>
              <th className="text-left px-5 py-3.5 font-medium text-text-secondary hidden xl:table-cell">Joined</th>
              <th className="text-right px-5 py-3.5 font-medium text-text-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, idx) => (
              <tr
                key={emp._id}
                className="border-b border-border-light last:border-0 hover:bg-slate-50/50 transition-colors"
                style={{ animationDelay: `${idx * 30}ms` }}
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar firstName={emp.firstName} lastName={emp.lastName} size="sm" />
                    <div>
                      <p className="font-medium text-text-primary">{emp.firstName} {emp.lastName}</p>
                      <p className="text-xs text-text-tertiary">{emp.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <Badge department={emp.department} />
                </td>
                <td className="px-5 py-3.5 text-text-secondary hidden lg:table-cell">{emp.designation}</td>
                <td className="px-5 py-3.5 text-text-primary font-medium hidden md:table-cell">
                  {formatCurrency(emp.salary)}
                </td>
                <td className="px-5 py-3.5 text-text-secondary hidden xl:table-cell">
                  {formatDate(emp.dateOfJoining)}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView(emp._id)}
                      className="p-2 rounded-lg text-text-tertiary hover:text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer"
                      title="View details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onEdit(emp)}
                      className="p-2 rounded-lg text-text-tertiary hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(emp)}
                      className="p-2 rounded-lg text-text-tertiary hover:text-danger hover:bg-danger-light transition-colors cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
