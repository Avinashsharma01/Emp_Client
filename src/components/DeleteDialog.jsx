import { AlertTriangle } from 'lucide-react';
import Modal from './ui/Modal';
import Button from './ui/Button';

export default function DeleteDialog({ isOpen, onClose, onConfirm, employee, loading }) {
  if (!employee) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Employee" size="sm">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 rounded-full bg-danger-light flex items-center justify-center mb-4">
          <AlertTriangle className="h-6 w-6 text-danger" />
        </div>
        <p className="text-sm text-text-secondary mb-1">
          Are you sure you want to delete
        </p>
        <p className="text-base font-semibold text-text-primary mb-4">
          {employee.firstName} {employee.lastName}?
        </p>
        <p className="text-xs text-text-tertiary mb-6">
          This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm} loading={loading}>
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
