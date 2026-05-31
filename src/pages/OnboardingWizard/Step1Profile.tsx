import React, { useRef } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { User, Mail, Calendar, Camera, ArrowRight, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import { updateProfile, setStep } from '../../features/onboardingSlice';
import { FormInput } from '../../components/FormInput';

const ProfileSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .required('Full Name is required'),
  age: Yup.number()
    .typeError('Age must be a valid number')
    .integer('Age must be a whole number')
    .positive('Age must be a positive number')
    .min(13, 'You must be at least 13 years old')
    .max(120, 'Please enter a valid age')
    .required('Age is required'),
  email: Yup.string()
    .trim()
    .email('Invalid email address')
    .required('Email address is required'),
  profilePicture: Yup.string()
    .nullable()
    .required('A profile picture is required'),
});

export const Step1Profile: React.FC = () => {
  const dispatch = useAppDispatch();
  const profileData = useAppSelector((state) => state.onboarding.profile);
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="page-fade-enter-active">
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Personal Profile</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Tell us about yourself to customize your onboarding experience.
        </p>
      </div>

      <Formik
        initialValues={{
          name: profileData.name || '',
          age: profileData.age || '',
          email: profileData.email || '',
          profilePicture: profileData.profilePicture || null,
        }}
        validationSchema={ProfileSchema}
        onSubmit={(values) => {
          dispatch(updateProfile(values));
          dispatch(setStep(2));
        }}
      >
        {({ values, errors, touched, setFieldValue, setFieldTouched }) => (
          <Form noValidate>
            {/* Custom Profile Picture Upload */}
            <div className="form-group" style={{ alignItems: 'center', marginBottom: '2rem' }}>
              <span className="form-label" style={{ alignSelf: 'flex-start' }}>
                Profile Picture <span className="required-star">*</span>
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.currentTarget.files?.[0];
                  if (file) {
                    if (file.size > 2 * 1024 * 1024) {
                      alert('Image is too large. Please select an image under 2MB.');
                      return;
                    }
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setFieldValue('profilePicture', reader.result as string);
                      setFieldTouched('profilePicture', true, true);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />

              <div
                className="profile-preview-wrapper"
                onClick={() => fileInputRef.current?.click()}
                style={{ cursor: 'pointer' }}
                role="button"
                aria-label="Upload profile picture"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    fileInputRef.current?.click();
                  }
                }}
              >
                {values.profilePicture ? (
                  <>
                    <img src={values.profilePicture} alt="Profile Preview" />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        width: '100%',
                        background: 'rgba(0,0,0,0.6)',
                        color: '#fff',
                        fontSize: '0.65rem',
                        padding: '0.25rem 0',
                        textAlign: 'center',
                      }}
                    >
                      Change
                    </div>
                  </>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Camera size={28} />
                    <span style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>Upload</span>
                  </div>
                )}
              </div>
              {touched.profilePicture && errors.profilePicture && (
                <span className="error-text" style={{ marginTop: '0.5rem' }}>
                  <AlertCircle size={14} /> {errors.profilePicture}
                </span>
              )}
            </div>

            <FormInput
              label="Full Name"
              name="name"
              type="text"
              placeholder="John Doe"
              required
              autocomplete="name"
              icon={<User size={18} />}
            />

            <FormInput
              label="Age"
              name="age"
              type="text"
              inputmode="numeric"
              placeholder="e.g. 25"
              required
              icon={<Calendar size={18} />}
            />

            <FormInput
              label="Email Address"
              name="email"
              type="email"
              placeholder="john@example.com"
              required
              autocomplete="email"
              icon={<Mail size={18} />}
            />

            <div className="button-row">
              <button type="submit" className="btn btn-primary">
                Next Step <ArrowRight size={18} />
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};
