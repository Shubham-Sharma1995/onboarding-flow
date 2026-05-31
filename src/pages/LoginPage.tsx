import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { User, Lock, LogIn, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store';
import { loginSuccess, loginFailure, clearAuthError } from '../features/authSlice';
import { FormInput } from '../components/FormInput';

const LoginSchema = Yup.object().shape({
  username: Yup.string()
    .trim()
    .required('Username is required'),
  password: Yup.string()
    .required('Password is required'),
});

export const LoginPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.auth);

  return (
    <div className="glass-card page-fade-enter-active">
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-secondary)' }}>
          Please sign in to continue your onboarding flow
        </p>
      </div>

      {error && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '1rem',
            background: 'var(--error-bg)',
            border: '1px solid var(--error)',
            borderRadius: '12px',
            color: 'var(--error)',
            fontSize: '0.875rem',
            marginBottom: '1.5rem',
          }}
        >
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <Formik
        initialValues={{ username: '', password: '' }}
        validationSchema={LoginSchema}
        onSubmit={(values, { setSubmitting }) => {
          // Clear any previous error
          dispatch(clearAuthError());

          // Simulated delay for premium feel
          setTimeout(() => {
            if (values.username === 'user123' && values.password === 'password123') {
              dispatch(loginSuccess({ username: values.username }));
            } else {
              dispatch(loginFailure('Invalid username or password. Try user123 / password123.'));
            }
            setSubmitting(false);
          }, 600);
        }}
      >
        {({ isSubmitting }) => (
          <Form noValidate>
            <FormInput
              label="Username"
              name="username"
              type="text"
              placeholder="e.g. user123"
              required
              autocomplete="username"
              icon={<User size={18} />}
              hint="Demo username is: user123"
              onFocus={() => {
                dispatch(clearAuthError());
              }}
            />

            <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              autocomplete="current-password"
              icon={<Lock size={18} />}
              hint="Demo password is: password123"
              onFocus={() => {
                dispatch(clearAuthError());
              }}
            />

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '1rem' }}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                'Verifying...'
              ) : (
                <>
                  <LogIn size={18} /> Sign In
                </>
              )}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
