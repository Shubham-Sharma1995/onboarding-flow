import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { type TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import authReducer from '../features/authSlice';
import onboardingReducer from '../features/onboardingSlice';
import { loadState, saveState } from './localStorage';

const rootReducer = combineReducers({
  auth: authReducer,
  onboarding: onboardingReducer,
});

const preloadedState = loadState();

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: preloadedState as any,
});

// Subscribe to store changes to persist them
store.subscribe(() => {
  saveState({
    auth: {
      isAuthenticated: store.getState().auth.isAuthenticated,
      username: store.getState().auth.username,
      error: null, // Don't persist temporary login errors
    },
    onboarding: store.getState().onboarding,
  });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
