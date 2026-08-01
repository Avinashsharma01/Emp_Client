import { useState, useEffect } from 'react';
import { useEmployees } from '../hooks/useEmployees';
import { validateEmployee, hasErrors } from '../utils/validators';
import { DEPARTMENTS } from '../utils/constants';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import toast from 'react-hot-toast';

const initialForm = {
  firstName: '', lastName: '', email: '', phone: '',
  department: '', designation: '', salary: '', dateOfJoining: '',
};

export default function EmployeeFormModal({ isOpen, onClose, employee }) {
  const { createEmployee, updateEmployee } = useEmployees();
  const isEdit = Boolean(employee?._id);

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (employee) {
        setForm({
          firstName: employee.firstName || '',
          lastName: employee.lastName || '',
          email: employee.email || '',
          phone: employee.phone || '',
          department: employee.department || '',
          designation: employee.designation || '',
          salary: employee.salary || '',
          dateOfJoining: employee.dateOfJoining
            ? new Date(employee.dateOfJoining).toISOString().split('T')[0]
            : '',
        });
      } else {
        setForm(initialForm);
      }
      setErrors({});
    }
  }, [isOpen, employee]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEmployee(form);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const payload = { ...form, salary: Number(form.salary) };

      if (isEdit) {
        await updateEmployee(employee._id, payload);
        toast.success('Employee updated');
      } else {
        await createEmployee(payload);
        toast.success('Employee created');
      }
      onClose(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => onClose(false)}
      title={isEdit ? 'Edit Employee' : 'Add Employee'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="First Name"
            placeholder="Avinash"
            value={form.firstName}
            onChange={handleChange('firstName')}
            error={errors.firstName}
          />
          <Input
            label="Last Name"
            placeholder="Sharma"
            value={form.lastName}
            onChange={handleChange('lastName')}
            error={errors.lastName}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="avinash@company.com"
            value={form.email}
            onChange={handleChange('email')}
            error={errors.email}
          />
          <Input
            label="Phone"
            type="tel"
            placeholder="6201693634"
            value={form.phone}
            onChange={handleChange('phone')}
            error={errors.phone}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Department"
            options={DEPARTMENTS}
            placeholder="Select department"
            value={form.department}
            onChange={handleChange('department')}
            error={errors.department}
          />
          <Input
            label="Designation"
            placeholder="Software Engineer"
            value={form.designation}
            onChange={handleChange('designation')}
            error={errors.designation}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Salary (₹)"
            type="number"
            placeholder="1200000"
            value={form.salary}
            onChange={handleChange('salary')}
            error={errors.salary}
          />
          <Input
            label="Date of Joining"
            type="date"
            value={form.dateOfJoining}
            onChange={handleChange('dateOfJoining')}
            error={errors.dateOfJoining}
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={() => onClose(false)}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            {isEdit ? 'Save Changes' : 'Add Employee'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
