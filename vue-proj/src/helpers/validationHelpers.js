

// validationHelpers.js
export const validationRules = {
  name: (value) => {
    if (!value?.trim()) return 'Name is required';
    if (value.trim().length < 2) return 'Minimum 2 characters required';
    return true;
  },
  phone: (value) => {
    if (!value) return 'Phone is required';
    if (value.replace(/\D/g, '').length < 11) return 'Invalid phone number';
    return true;
  },
  // Валидация email
 email: (value) => {
  if (!value) return 'Email is required';
  if (!/^\S+@\S+\.\S+$/.test(value)) return 'Invalid email format';
  return true;
},

    // Валидация пароля
  password: (value) => {
  if (!value) return 'Password is required';
  if (value.length < 8) return 'Minimum 8 characters';
  return true;
},
};

