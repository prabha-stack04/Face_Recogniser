export interface UserProfile {
  name: string;
  age: number;
  country: string;
}

export interface FaceImage {
  id: string;
  url: string;
}

export interface TestAnswer {
  imageId: string;
  answer: 'seen' | 'new';
  reactionTime: number;
}

export interface LeaderboardEntry {
  _id?: string;
  name: string;
  country: string;
  finalAccuracy: number;
  averageReactionTime: number;
  classification: string;
}

export interface TestResult {
  finalAccuracy: number;
  averageReactionTime: number;
  classification: string;
}
