import mongoose, { Schema, Document } from "mongoose";

export interface ITodo extends Document {
  userId: string;
  text: string;
  completed: boolean;
}

const todoSchema = new Schema<ITodo>({
  userId: { type: String, required: true },
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
});

export default mongoose.model<ITodo>("Todo", todoSchema);
