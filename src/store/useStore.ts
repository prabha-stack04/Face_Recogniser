import { create } from 'zustand';
import { UserProfile, FaceImage, TestAnswer, TestResult } from '../types';

interface AppState {
  userProfile: UserProfile | null;
  memorizationImages: FaceImage[];
  testImages: FaceImage[];
  answers: TestAnswer[];
  result: TestResult | null;
  
  setUserProfile: (profile: UserProfile) => void;
  setTestSession: (memImages: FaceImage[], testImages: FaceImage[]) => void;
  addAnswer: (answer: TestAnswer) => void;
  setResult: (result: TestResult) => void;
  resetTest: () => void;
}

export const useStore = create<AppState>((set) => ({
  userProfile: null,
  memorizationImages: [],
  testImages: [],
  answers: [],
  result: null,

  setUserProfile: (profile) => set({ userProfile: profile }),
  setTestSession: (memImages, testImages) => set({ memorizationImages: memImages, testImages }),
  addAnswer: (answer) => set((state) => ({ answers: [...state.answers, answer] })),
  setResult: (result) => set({ result }),
  resetTest: () => set({ userProfile: null, memorizationImages: [], testImages: [], answers: [], result: null }),
}));
