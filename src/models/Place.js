import { Schema, model } from 'mongoose';

const placeSchema = new Schema({
  name:                { type: String, required: true },
  address:             { type: String },
  phone_number:        { type: String },
  required_pass_level: { type: Number, required: true, min: 1, max: 5 },
  required_age_level:  { type: Number, required: true, min: 0 },
}, { timestamps: true });

export default model('Place', placeSchema);