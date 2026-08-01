import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, LayoutGrid, List, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEmployees } from '../hooks/useEmployees';
import api from '../api/axios';
import SearchBar from '../components/SearchBar';
import StatsCards from '../components/StatsCards';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeCard from '../components/EmployeeCard';
import DeleteDialog from '../components/DeleteDialog';
import EmployeeFormModal from './EmployeeForm';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import toast from 'react-hot-toast';

export default function EmployeeList() {
  const navigate = useNavigate();
  const { employees, pagination, loading, fetchEmployees, deleteEmployee } = useEmployees();

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('table');
  const [formModal, setFormModal] = useState({ open: false, employee: null });
  const [deleteModal, setDeleteModal] = useState({ open: false, employee: null });
  const [deleting, setDeleting] = useState(false);
  const [allEmployees, setAllEmployees] = useState([]);

  const loadEmployees = useCallback(() => {
    fetchEmployees({ search, page, limit: 10 });
  }, [fetchEmployees, search, page]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const { data } = await api.get('/employees', { params: { limit: 1000 } });
        setAllEmployees(data.employees);
      } catch { /* stats are supplementary */ }
    };
    fetchAll();
  }, [employees]);

  useEffect(() => {
    const timer = setTimeout(() => { setPage(1); }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteEmployee(deleteModal.employee._id);
      toast.success('Employee deleted');
      setDeleteModal({ open: false, employee: null });
      loadEmployees();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  const handleFormClose = (saved) => {
    setFormModal({ open: false, employee: null });
    if (saved) loadEmployees();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <StatsCards employees={allEmployees} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Employees</h1>
          <p className="text-sm text-text-secondary mt-0.5">
            {pagination.total} {pagination.total === 1 ? 'member' : 'members'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-64">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="hidden sm:flex items-center border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 transition-colors cursor-pointer ${viewMode === 'table' ? 'bg-primary-50 text-primary-600' : 'text-text-tertiary hover:text-text-primary'}`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 transition-colors cursor-pointer ${viewMode === 'grid' ? 'bg-primary-50 text-primary-600' : 'text-text-tertiary hover:text-text-primary'}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
          <Button onClick={() => setFormModal({ open: true, employee: null })}>
            <Plus className="h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </div>

      {loading ? (
        <Spinner className="py-20" />
      ) : employees.length === 0 ? (
        <EmptyState
          title={search ? 'No results found' : 'No employees yet'}
          description={search ? `No employees match "${search}"` : 'Get started by adding your first employee'}
          action={
            !search && (
              <Button onClick={() => setFormModal({ open: true, employee: null })}>
                <Plus className="h-4 w-4" />
                Add Employee
              </Button>
            )
          }
        />
      ) : viewMode === 'table' ? (
        <EmployeeTable
          employees={employees}
          onView={(id) => navigate(`/employees/${id}`)}
          onEdit={(emp) => setFormModal({ open: true, employee: emp })}
          onDelete={(emp) => setDeleteModal({ open: true, employee: emp })}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {employees.map((emp) => (
            <EmployeeCard
              key={emp._id}
              employee={emp}
              onView={(id) => navigate(`/employees/${id}`)}
              onEdit={(emp) => setFormModal({ open: true, employee: emp })}
              onDelete={(emp) => setDeleteModal({ open: true, employee: emp })}
            />
          ))}
        </div>
      )}

      {pagination.pages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-text-secondary">
            Page {pagination.page} of {pagination.pages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
              disabled={page >= pagination.pages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <EmployeeFormModal
        isOpen={formModal.open}
        onClose={handleFormClose}
        employee={formModal.employee}
      />

      <DeleteDialog
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, employee: null })}
        onConfirm={handleDelete}
        employee={deleteModal.employee}
        loading={deleting}
      />
    </div>
  );
}
