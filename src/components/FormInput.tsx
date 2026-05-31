import React, { type ReactNode } from 'react';
import { useField } from 'formik';
import { AlertCircle } from 'lucide-react';

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  icon?: ReactNode;
  required?: boolean;
  inputmode?: 'search' | 'text' | 'none' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal';
  autocomplete?: string;
  maxlength?: number;
  pattern?: string;
  hint?: string;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlurAction?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  icon,
  required,
  hint,
  onFocus,
  onBlurAction,
  onChange,
  ...props
}) => {
  const [field, meta] = useField(props.name);
  const showError = meta.touched && meta.error;

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    field.onBlur(e);
    if (onBlurAction) {
      onBlurAction(e);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e);
    } else {
      field.onChange(e);
    }
  };

  return (
    <div className="form-group">
      <label htmlFor={props.name} className="form-label">
        {label} {required && <span className="required-star" aria-hidden="true">*</span>}
      </label>
      <div className="input-wrapper">
        <input
          id={props.name}
          className={`form-input ${showError ? 'input-error' : ''}`}
          {...props}
          name={field.name}
          value={field.value}
          type={props.type || 'text'}
          placeholder={props.placeholder}
          inputMode={props.inputmode}
          autoComplete={props.autocomplete}
          maxLength={props.maxlength}
          pattern={props.pattern}
          onFocus={onFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          aria-invalid={showError ? 'true' : 'false'}
          aria-describedby={showError ? `${props.name}-error` : hint ? `${props.name}-hint` : undefined}
        />
        {icon && <span className="input-icon">{icon}</span>}
      </div>
      {hint && !showError && (
        <span id={`${props.name}-hint`} className="hint-text">
          {hint}
        </span>
      )}
      {showError && (
        <span id={`${props.name}-error`} className="error-text" role="alert">
          <AlertCircle size={14} /> {meta.error}
        </span>
      )}
    </div>
  );
};
