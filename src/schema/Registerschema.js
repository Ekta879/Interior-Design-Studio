export const registrationSchema = {
  firstName: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\s]+$/,
    errorMessages: {
      required: 'First name is required',
      minLength: 'First name must be at least 2 characters',
      maxLength: 'First name must not exceed 50 characters',
      pattern: 'First name can only contain letters and spaces'
    }
  },
  lastName: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\s]+$/,
    errorMessages: {
      required: 'Last name is required',
      minLength: 'Last name must be at least 2 characters',
      maxLength: 'Last name must not exceed 50 characters',
      pattern: 'Last name can only contain letters and spaces'
    }
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMessages: {
      required: 'Email is required',
      pattern: 'Please enter a valid email address'
    }
  },
  password: {
    required: true,
    minLength: 8,
    maxLength: 100,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    errorMessages: {
      required: 'Password is required',
      minLength: 'Password must be at least 8 characters',
      maxLength: 'Password must not exceed 100 characters',
      pattern: 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    }
  },
  confirmPassword: {
    required: true,
    mustMatch: 'password',
    errorMessages: {
      required: 'Please confirm your password',
      mustMatch: 'Passwords do not match'
    }
  }
};

export const loginSchema = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    errorMessages: {
      required: 'Email is required',
      pattern: 'Please enter a valid email address'
    }
  },
  password: {
    required: true,
    errorMessages: {
      required: 'Password is required'
    }
  }
};

// Schema validator function
export const validateField = (fieldName, value, schema, allValues = {}) => {
  const fieldSchema = schema[fieldName];
  if (!fieldSchema) return null;

  // Required validation
  if (fieldSchema.required && (!value || value.trim() === '')) {
    return fieldSchema.errorMessages.required;
  }

  // Skip other validations if field is empty and not required
  if (!value || value.trim() === '') {
    return null;
  }

  // Min length validation
  if (fieldSchema.minLength && value.length < fieldSchema.minLength) {
    return fieldSchema.errorMessages.minLength;
  }

  // Max length validation
  if (fieldSchema.maxLength && value.length > fieldSchema.maxLength) {
    return fieldSchema.errorMessages.maxLength;
  }

  // Pattern validation
  if (fieldSchema.pattern && !fieldSchema.pattern.test(value)) {
    return fieldSchema.errorMessages.pattern;
  }

  // Match validation (for confirm password)
  if (fieldSchema.mustMatch && value !== allValues[fieldSchema.mustMatch]) {
    return fieldSchema.errorMessages.mustMatch;
  }

  return null;
};

// Validate entire form
export const validateForm = (values, schema) => {
  const errors = {};
  
  Object.keys(schema).forEach(fieldName => {
    const error = validateField(fieldName, values[fieldName], schema, values);
    if (error) {
      errors[fieldName] = error;
    }
  });

  return errors;
};
