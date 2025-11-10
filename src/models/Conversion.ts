import mongoose, { Schema, Document } from "mongoose";

export interface IConversion extends Document {
  from: string;
  to: string;
  amount: number;
  result: number;
  rate: number;
  date: Date;
}

const ConversionSchema = new Schema<IConversion>({
  from: { type: String, required: true },
  to: { type: String, required: true },
  amount: { type: Number, required: true },
  result: { type: Number, required: true },
  rate: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

export default mongoose.model<IConversion>("Conversion", ConversionSchema);
