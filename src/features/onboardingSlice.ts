import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ProfileData {
  name: string;
  age: string;
  email: string;
  profilePicture: string | null; // Base64 representation of profile image
}

export interface PaymentData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export interface OnboardingState {
  currentStep: number;
  completed: boolean;
  profile: ProfileData;
  songs: string[];
  payment: PaymentData;
}

const initialState: OnboardingState = {
  currentStep: 1,
  completed: false,
  profile: {
    name: '',
    age: '',
    email: '',
    profilePicture: null,
  },
  songs: [''], // Starts with one empty song field
  payment: {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  },
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState,
  reducers: {
    updateProfile: (state, action: PayloadAction<ProfileData>) => {
      state.profile = action.payload;
    },
    updateSongs: (state, action: PayloadAction<string[]>) => {
      state.songs = action.payload;
    },
    updatePayment: (state, action: PayloadAction<PaymentData>) => {
      state.payment = action.payload;
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    completeOnboarding: (state) => {
      state.completed = true;
    },
    resetOnboarding: () => {
      return initialState;
    },
  },
});

export const {
  updateProfile,
  updateSongs,
  updatePayment,
  setStep,
  completeOnboarding,
  resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;
