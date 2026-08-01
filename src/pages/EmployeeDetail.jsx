import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Building2, Briefcase, Calendar, IndianRupee, Pencil, Trash2 } from 'lucide-react';
import { useEmployees } from '../hooks/useEmployees';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import DeleteDialog from '../components/DeleteDialog';
import EmployeeFormModal from './EmployeeForm';
import { formatCurrency, formatDate } from '../utils/constants';
import toast from 'react-hot-toast';

export default function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employee, loading, fetchEmployee, deleteEmployee } = useEmployees();

  const [formModal, setFormModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchEmployee(id);
  }, [id, fetchEmployee]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteEmployee(id);
      toast.success('Employee deleted');
      navigate('/', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  const handleFormClose = (saved) => {
    setFormModal(false);
    if (saved) fetchEmployee(id);
  };

  if (loading || !employee) {
    return <Spinner className="py-32" size="lg" />;
  }

  const details = [
    { icon: Mail, label: 'Email', value: employee.email },
    { icon: Phone, label: 'Phone', value: employee.phone },
    { icon: Building2, label: 'Department', value: <Badge department={employee.department} /> },
    { icon: Briefcase, label: 'Designation', value: employee.designation },
    { icon: IndianRupee, label: 'Salary', value: formatCurrency(employee.salary) },
    { icon: Calendar, label: 'Date of Joining', value: formatDate(employee.dateOfJoining) },
  ];

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="bg-linear-to from-primary-600 to-primary-500 h-28" />
        <div className="px-6 sm:px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-6">
            <div className="ring-4 ring-white rounded-full">
              <Avatar firstName={employee.firstName} lastName={employee.lastName} size="xl" />
            </div>
            <div className="flex-1 sm:pb-1">
              <h1 className="text-2xl font-bold text-text-primary">
                {employee.firstName} {employee.lastName}
              </h1>
              <p className="text-sm text-text-secondary mt-0.5">{employee.designation}</p>
            </div>
            <div className="flex gap-2 sm:pb-1">
              <Button variant="secondary" size="sm" onClick={() => setFormModal(true)}>
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </Button>
              <Button variant="danger" size="sm" onClick={() => setDeleteModal(true)}>
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {details.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3 p-4 rounded-xl bg-surface border border-border-light"
              >
                <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-primary-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-text-tertiary mb-0.5">{label}</p>
                  <div className="text-sm font-medium text-text-primary truncate">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <EmployeeFormModal isOpen={formModal} onClose={handleFormClose} employee={employee} />

      <DeleteDialog
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={handleDelete}
        employee={employee}
        loading={deleting}
      />
    </div>
  );
}
