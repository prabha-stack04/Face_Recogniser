import mongoose, { Schema, Document } from 'mongoose';

export interface IAnswer {
  imageId: string;
  answer: 'seen' | 'new';
  reactionTime: number;
}

export interface IUser extends Document {
  name: string;
  age: number;
  country: string;
  answers: IAnswer[];
  finalAccuracy: number;
  averageReactionTime: number;
  classification: string;
  createdAt: Date;
}

const AnswerSchema = new Schema({
  imageId: { type: String, required: true },
  answer: { type: String, enum: ['seen', 'new'], required: true },
  reactionTime: { type: Number, required: true },
});

const UserSchema = new Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  country: { type: String, required: true },
  answers: [AnswerSchema],
  finalAccuracy: { type: Number, default: 0 },
  averageReactionTime: { type: Number, default: 0 },
  classification: { type: String, default: 'Pending' },
  createdAt: { type: Date, default: Date.now },
});

export const User = mongoose.model<IUser>('User', UserSchema);
