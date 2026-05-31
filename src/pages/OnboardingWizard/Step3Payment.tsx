import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { CreditCard, Calendar, Lock, ArrowLeft, Check } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import { updatePayment, setStep } from '../../features/onboardingSlice';
import { FormInput } from '../../components/FormInput';
import { CardVisualizer } from '../../components/CardVisualizer';

const PaymentSchema = Yup.object().shape({
  cardNumber: Yup.string()
    .required('Card number is required')
    .test('len', 'Card number must be between 13 and 16 digits', (val) => {
      if (!val) return false;
      const clean = val.replace(/\s+/g, '');
      return clean.length >= 13 && clean.length <= 16;
    }),
  expiryDate: Yup.string()
    .required('Expiry date is required')
    .matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, 'Expiry date must be in MM/YY format')
    .test('is-future', 'Card is expired / date must be in the future', (value) => {
      if (!value) return false;
      const parts = value.split('/');
      if (parts.length !== 2) return false;
      const month = parseInt(parts[0], 10);
      const year = parseInt(`20${parts[1]}`, 10);
      
      const now = new Date();
      const currentMonth = now.getMonth() + 1; // getMonth is 0-indexed
      const currentYear = now.getFullYear();

      if (year > currentYear) return true;
      if (year === currentYear && month >= currentMonth) return true;
      return false;
    }),
  cvv: Yup.string()
    .required('CVV is required')
    .matches(/^[0-9]{3,4}$/, 'CVV must be 3 or 4 digits'),
});

export const Step3Payment: React.FC = () => {
  const dispatch = useAppDispatch();
  const paymentData = useAppSelector((state) => state.onboarding.payment);
  const profileName = useAppSelector((state) => state.onboarding.profile.name);
  const [isCvvFocused, setIsCvvFocused] = useState(false);

  return (
    <div className="page-fade-enter-active">
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Payment Information</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Please enter your card details. No charges will be made.
        </p>
      </div>

      <Formik
        initialValues={{
          cardNumber: paymentData.cardNumber || '',
          expiryDate: paymentData.expiryDate || '',
          cvv: paymentData.cvv || '',
        }}
        validationSchema={PaymentSchema}
        onSubmit={(values) => {
          dispatch(updatePayment(values));
          dispatch(setStep(4)); // Directs to step 4 (Success / Finish)
        }}
      >
        {({ values, setFieldValue }) => (
          <Form noValidate>
            {/* Real-time Interactive Card Preview */}
            <CardVisualizer
              cardNumber={values.cardNumber}
              cardHolderName={profileName}
              expiryDate={values.expiryDate}
              cvv={values.cvv}
              isFlipped={isCvvFocused}
            />

            <FormInput
              label="Card Number"
              name="cardNumber"
              type="text"
              inputmode="numeric"
              placeholder="4111 2222 3333 4444"
              required
              autocomplete="cc-number"
              icon={<CreditCard size={18} />}
              onFocus={() => setIsCvvFocused(false)}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                // Formatting: Only numbers, group into blocks of 4
                let val = e.target.value.replace(/\D/g, '');
                if (val.length > 16) val = val.substring(0, 16);
                const formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                setFieldValue('cardNumber', formatted);
              }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <FormInput
                label="Expiry Date"
                name="expiryDate"
                type="text"
                inputmode="numeric"
                placeholder="MM/YY"
                required
                autocomplete="cc-exp"
                icon={<Calendar size={18} />}
                onFocus={() => setIsCvvFocused(false)}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  // Formatting: Only numbers, add "/" after first 2 digits
                  let val = e.target.value.replace(/\D/g, '');
                  if (val.length > 4) val = val.substring(0, 4);
                  if (val.length > 2) {
                    val = `${val.substring(0, 2)}/${val.substring(2)}`;
                  }
                  setFieldValue('expiryDate', val);
                }}
              />

              <FormInput
                label="Security Code (CVV)"
                name="cvv"
                type="text"
                inputmode="numeric"
                placeholder="123"
                required
                autocomplete="cc-csc"
                icon={<Lock size={18} />}
                onFocus={() => setIsCvvFocused(true)}
                onBlurAction={() => setIsCvvFocused(false)}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  // Formatting: Only numbers, max length of 4
                  const val = e.target.value.replace(/\D/g, '').substring(0, 4);
                  setFieldValue('cvv', val);
                }}
              />
            </div>

            <div className="button-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  dispatch(updatePayment(values));
                  dispatch(setStep(2));
                }}
              >
                <ArrowLeft size={18} /> Back
              </button>
              <button type="submit" className="btn btn-primary">
                Complete Onboarding <Check size={18} />
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};
