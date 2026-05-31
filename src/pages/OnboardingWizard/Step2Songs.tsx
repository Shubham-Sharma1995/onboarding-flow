import React from 'react';
import { Formik, Form, FieldArray, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Music, Plus, Trash2, ArrowLeft, ArrowRight, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store';
import { updateSongs, setStep } from '../../features/onboardingSlice';

const SongsSchema = Yup.object().shape({
  songs: Yup.array()
    .of(
      Yup.string()
        .trim()
        .required('Song title cannot be blank')
    )
    .min(1, 'Please add at least one song'),
});

export const Step2Songs: React.FC = () => {
  const dispatch = useAppDispatch();
  const songsData = useAppSelector((state) => state.onboarding.songs);

  return (
    <div className="page-fade-enter-active">
      <div style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Favorite Songs</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Tell us about your music taste! Add some of your favorite tracks.
        </p>
      </div>

      <Formik
        initialValues={{
          // Ensure we have at least one element to render
          songs: songsData.length > 0 ? songsData : [''],
        }}
        validationSchema={SongsSchema}
        onSubmit={(values) => {
          dispatch(updateSongs(values.songs));
          dispatch(setStep(3));
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur }) => (
          <Form noValidate>
            <FieldArray name="songs">
              {({ push, remove }) => (
                <div>
                  <div className="songs-list">
                    {values.songs.map((_, index) => (
                      <div key={index} className="song-item">
                        <div className="form-group" style={{ margin: 0, flex: 1 }}>
                          <div className="input-wrapper">
                            <input
                              id={`songs.${index}`}
                              name={`songs.${index}`}
                              type="text"
                              className="form-input"
                              placeholder={`Favorite Song #${index + 1}`}
                              style={{ paddingLeft: '2.75rem' }}
                              value={values.songs[index]}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              required
                            />
                            <span className="input-icon">
                              <Music size={18} />
                            </span>
                          </div>
                          <ErrorMessage name={`songs.${index}`}>
                            {(msg) => (
                              <span className="error-text">
                                <AlertCircle size={12} /> {msg}
                              </span>
                            )}
                          </ErrorMessage>
                        </div>

                        {values.songs.length > 1 && (
                          <button
                            type="button"
                            className="btn-remove-song"
                            onClick={() => remove(index)}
                            aria-label={`Remove song ${index + 1}`}
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ width: '100%', marginBottom: '1.5rem', borderStyle: 'dashed' }}
                    onClick={() => push('')}
                  >
                    <Plus size={18} /> Add Another Song
                  </button>
                </div>
              )}
            </FieldArray>

            {typeof errors.songs === 'string' && touched.songs && (
              <span className="error-text" style={{ marginBottom: '1rem', display: 'block' }}>
                <AlertCircle size={14} /> {errors.songs}
              </span>
            )}

            <div className="button-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  // Save current inputs to Redux even when going back
                  dispatch(updateSongs(values.songs));
                  dispatch(setStep(1));
                }}
              >
                <ArrowLeft size={18} /> Back
              </button>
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
