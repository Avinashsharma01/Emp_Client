const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

export const validateEmployee = (data) => {
  const errors = {};

  if (!data.firstName?.trim()) errors.firstName = 'First name is required';
  if (!data.lastName?.trim()) errors.lastName = 'Last name is required';

  if (!data.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!data.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(data.phone.replace(/\D/g, ''))) {
    errors.phone = 'Enter a valid 10-digit phone number';
  }

  if (!data.department) errors.department = 'Select a department';
  if (!data.designation?.trim()) errors.designation = 'Designation is required';

  if (!data.salary && data.salary !== 0) {
    errors.salary = 'Salary is required';
  } else if (Number(data.salary) <= 0) {
    errors.salary = 'Salary must be greater than 0';
  }

  if (!data.dateOfJoining) errors.dateOfJoining = 'Date of joining is required';

  return errors;
};

export const validateLogin = (data) => {
  const errors = {};

  if (!data.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!data.password?.trim()) {
    errors.password = 'Password is required';
  }

  return errors;
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;
