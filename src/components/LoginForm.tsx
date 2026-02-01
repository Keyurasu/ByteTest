import React, { useReducer, FormEvent } from 'react';
import { LoginFormData, LoginError, LoginState } from '../types/auth';

interface LoginFormProps {
  onSubmit: (data: LoginFormData) => Promise<void>;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
}

type LoginFormAction =
  | { type: 'SET_FIELD'; field: keyof LoginFormData; value: string | boolean }
  | { type: 'SET_ERROR'; error: LoginError }
  | { type: 'SET_LOADING'; isLoading: boolean }
  | { type: 'SET_SUCCESS'; isSuccess: boolean }
  | { type: 'RESET' };

const initialState: LoginFormData & LoginState = {
  email: '',
  password: '',
  rememberMe: false,
  isLoading: false,
  error: null,
  isSuccess: false,
};

function loginReducer(
  state: typeof initialState,
  action: LoginFormAction
): typeof initialState {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value, error: null };
    case 'SET_ERROR':
      return { ...state, error: action.error, isLoading: false };
    case 'SET_LOADING':
      return { ...state, isLoading: action.loading };
    case 'SET_SUCCESS':
      return { ...state, isSuccess: action.isSuccess, isLoading: false };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  onForgotPassword,
  onSignUp,
}) => {
  const [state, dispatch] = useReducer(loginReducer, initialState);

  const validateForm = (): LoginError | null => {
    const errors: LoginError = {};

    if (!state.email) {
      errors.email = 'Email is required';
    } else if (!validateEmail(state.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!state.password) {
      errors.password = 'Password is required';
    } else if (!validatePassword(state.password)) {
      errors.password = 'Password must be at least 8 characters';
    }

    return Object.keys(errors).length > 0 ? errors : null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      dispatch({ type: 'SET_ERROR', error: validationError });
      return;
    }

    dispatch({ type: 'SET_LOADING', loading: true });

    try {
      await onSubmit({
        email: state.email,
        password: state.password,
        rememberMe: state.rememberMe,
      });
      dispatch({ type: 'SET_SUCCESS', isSuccess: true });
    } catch (error) {
      dispatch({
        type: 'SET_ERROR',
        error: {
          general: 'Invalid email or password. Please try again.',
        },
      });
    }
  };

  const handleFieldChange = (
    field: keyof LoginFormData,
    value: string | boolean
  ) => {
    dispatch({ type: 'SET_FIELD', field, value });
  };

  if (state.isSuccess) {
    return (
      <div className="login-container">
        <div className="login-card glass-card">
          <div className="success-message">
            <div className="success-icon" aria-hidden="true">✓</div>
            <h2>Login Successful!</h2>
            <p>Welcome back! Redirecting you to your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-card glass-card">
        <div className="login-header">
          <h1>Welcome Back</h1>
          <p>Sign in to continue to your account</p>
        </div>

        {state.error?.general && (
          <div className="error-banner" role="alert">
            <span aria-hidden="true">⚠</span>
            {state.error.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              required
              aria-invalid={!!state.error?.email}
              aria-describedby={state.error?.email ? 'email-error' : undefined}
              value={state.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              className={`form-input ${state.error?.email ? 'input-error' : ''}`}
              placeholder="you@example.com"
            />
            {state.error?.email && (
              <span id="email-error" className="error-message" role="alert">
                {state.error.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="current-password"
              required
              minLength={8}
              aria-invalid={!!state.error?.password}
              aria-describedby={state.error?.password ? 'password-error' : undefined}
              value={state.password}
              onChange={(e) => handleFieldChange('password', e.target.value)}
              className={`form-input ${state.error?.password ? 'input-error' : ''}`}
              placeholder="••••••••"
            />
            {state.error?.password && (
              <span id="password-error" className="error-message" role="alert">
                {state.error.password}
              </span>
            )}
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={state.rememberMe}
                onChange={(e) => handleFieldChange('rememberMe', e.target.checked)}
                className="checkbox-input"
              />
              <span>Remember me</span>
            </label>

            {onForgotPassword && (
              <button
                type="button"
                onClick={onForgotPassword}
                className="link-button"
                aria-label="Reset your password"
              >
                Forgot password?
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={state.isLoading}
            className="submit-button"
            aria-busy={state.isLoading}
          >
            {state.isLoading ? (
              <span className="button-content">
                <span className="spinner" aria-hidden="true"></span>
                Signing in...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account?{' '}
            {onSignUp && (
              <button
                type="button"
                onClick={onSignUp}
                className="link-button"
                aria-label="Create a new account"
              >
                Sign up
              </button>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
