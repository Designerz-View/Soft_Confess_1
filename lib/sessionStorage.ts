const STORAGE_KEY = 'pocket-storybook-state';

export interface SessionState {
  currentStep: number;
  unlockedFragments: number[];
  completedInteractions: string[];
}

export function saveState(state: SessionState): void {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function loadState(): SessionState | null {
  if (typeof window !== 'undefined') {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  }
  return null;
}

export function clearState(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}
