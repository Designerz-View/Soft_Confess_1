import { createMachine } from 'xstate';

export const flowMachine = createMachine({
  id: 'storybook',
  initial: 'step1',
  context: {
    currentStep: 1,
    unlockedFragments: [] as number[],
  },
  states: {
    step1: {
      on: { NEXT: 'step2' }
    },
    step2: {
      on: { NEXT: 'step3', BACK: 'step1' }
    },
    step3: {
      on: { NEXT: 'step4', BACK: 'step2' }
    },
    step4: {
      on: { NEXT: 'step5', BACK: 'step3' }
    },
    step5: {
      on: { NEXT: 'step6', BACK: 'step4' }
    },
    step6: {
      on: { NEXT: 'step7', BACK: 'step5' }
    },
    step7: {
      on: { NEXT: 'complete', BACK: 'step6' }
    },
    complete: {
      type: 'final'
    }
  }
});
