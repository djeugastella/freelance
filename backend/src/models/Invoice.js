import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  label: String,
  qty: { type: Number, default: 1 },
  unitPrice: { type: Number, default: 0 }
}, { _id: false });

const invoiceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  items: [itemSchema],
  currency: { type: String, default: 'EUR' },
  total: { type: Number, default: 0 },
  status: { type: String, enum: ['paid','unpaid'], default: 'unpaid' },
  dueDate: Date,
}, { timestamps: true });

export default mongoose.model('Invoice', invoiceSchema);
