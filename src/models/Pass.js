import { Schema, model } from 'mongoose';

const passSchema = new Schema({
  level:  { type: Number, required: true, min: 1, max: 5 },
  places: [{ type: Schema.Types.ObjectId, ref: 'Place' }],
}, { timestamps: true });

export default model('Pass', passSchema);