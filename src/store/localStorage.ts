/**
 * Utility functions for loading and saving Redux state to/from localStorage.
 */

export const loadState = () => {
  try {
    const serializedState = localStorage.getItem('onboarding-flow-state');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Failed to load state from localStorage:', err);
    return undefined;
  }
};

export const saveState = (state: any) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('onboarding-flow-state', serializedState);
  } catch (err) {
    console.error('Failed to save state to localStorage:', err);
  }
};
