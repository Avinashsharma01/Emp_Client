import { useState, useCallback } from 'react';
import api from '../api/axios';

export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState(null);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1, limit: 10 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEmployees = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get('/employees', { params });
      setEmployees(data.employees);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchEmployee = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get(`/employees/${id}`);
      setEmployee(data.employee);
      return data.employee;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch employee');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createEmployee = useCallback(async (employeeData) => {
    const { data } = await api.post('/employees', employeeData);
    return data;
  }, []);

  const updateEmployee = useCallback(async (id, employeeData) => {
    const { data } = await api.put(`/employees/${id}`, employeeData);
    return data;
  }, []);

  const deleteEmployee = useCallback(async (id) => {
    const { data } = await api.delete(`/employees/${id}`);
    return data;
  }, []);

  return {
    employees, employee, pagination, loading, error,
    fetchEmployees, fetchEmployee, createEmployee, updateEmployee, deleteEmployee,
  };
};
