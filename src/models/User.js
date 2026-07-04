import { Schema, model } from 'mongoose';

const userSchema = new Schema({
  first_name:   { type: String, required: true },
  last_name:    { type: String, required: true },
  age:          { type: Number, required: true, min: 0 },
  phone_number: { type: String },
  address:      { type: String },
  pass_id:      { type: Schema.Types.ObjectId, ref: 'Pass' },
}, { timestamps: true });

export default model('User', userSchema);