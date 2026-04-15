// Global type definitions for the application

// Example user type
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// Example API response type
export interface ApiResponse<T> {
  data: T;
  message: string;
  status: 'success' | 'error';
}

// Example form data type
export interface FormState<T> {
  values: T;
  errors: Record<string, string>;
  isSubmitting: boolean;
  isValid: boolean;
}

// Add more types as needed for your application