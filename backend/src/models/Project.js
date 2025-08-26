import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ['pending','in_progress','done'], default: 'pending' },
  tags: [String],
  link: String,
  imageUrl: String,
  budget: Number,
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
