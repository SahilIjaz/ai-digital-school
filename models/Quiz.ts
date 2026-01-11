import mongoose, { Schema, Document, Model } from "mongoose";

export interface IQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  points: number;
}

export interface IQuiz extends Document {
  title: string;
  subject: string;
  class: number;
  difficulty: "easy" | "medium" | "hard";
  timeLimit: number;
  questions: IQuizQuestion[];
  createdAt: Date;
  updatedAt: Date;
}

const QuizQuestionSchema = new Schema({
  id: { type: String, required: true },
  question: { type: String, required: true },
  options: { type: [String], required: true },
  correctAnswer: { type: Number, required: true },
  points: { type: Number, required: true, default: 10 },
});

const QuizSchema = new Schema<IQuiz>(
  {
    title: {
      type: String,
      required: [true, "Quiz title is required"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
    },
    class: {
      type: Number,
      required: [true, "Class is required"],
      min: 1,
      max: 10,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      required: true,
    },
    timeLimit: {
      type: Number,
      required: true,
      default: 15,
    },
    questions: {
      type: [QuizQuestionSchema],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Quiz: Model<IQuiz> =
  mongoose.models.Quiz || mongoose.model<IQuiz>("Quiz", QuizSchema);

export default Quiz;
