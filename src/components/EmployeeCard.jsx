import { Eye, Pencil, Trash2 } from 'lucide-react';
import Avatar from './ui/Avatar';
import Badge from './ui/Badge';
import { formatCurrency } from '../utils/constants';

export default function EmployeeCard({ employee, onView, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-border p-5 hover:shadow-md transition-all duration-200 animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar firstName={employee.firstName} lastName={employee.lastName} size="md" />
          <div>
            <p className="font-semibold text-text-primary">
              {employee.firstName} {employee.lastName}
            </p>
            <p className="text-xs text-text-tertiary mt-0.5">{employee.designation}</p>
          </div>
        </div>
        <Badge department={employee.department} />
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Email</span>
          <span className="text-text-primary truncate ml-4">{employee.email}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Salary</span>
          <span className="text-text-primary font-medium">{formatCurrency(employee.salary)}</span>
        </div>
      </div>

      <div className="flex items-center gap-1 pt-3 border-t border-border-light">
        <button
          onClick={() => onView(employee._id)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-text-secondary
                     rounded-lg hover:text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5" />
          View
        </button>
        <button
          onClick={() => onEdit(employee)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-text-secondary
                     rounded-lg hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
        <button
          onClick={() => onDelete(employee)}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-text-secondary
                     rounded-lg hover:text-danger hover:bg-danger-light transition-colors cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
}
