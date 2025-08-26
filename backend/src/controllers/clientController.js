import Client from '../models/Client.js';

export async function list(req, res) {
  const items = await Client.find({ userId: req.user.id });
  res.json(items);
}

export async function getOne(req, res) {
  const item = await Client.findOne({ _id: req.params.id, userId: req.user.id });
  if (!item) return res.status(404).json({ error: 'client not found' });
  res.json(item);
}

export async function create(req, res) {
  const payload = { ...req.body, userId: req.user.id };
  const item = await Client.create(payload);
  res.status(201).json(item);
}

export async function update(req, res) {
  const item = await Client.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  if (!item) return res.status(404).json({ error: 'client not found' });
  res.json(item);
}

export async function remove(req, res) {
  const r = await Client.deleteOne({ _id: req.params.id, userId: req.user.id });
  if (!r.deletedCount) return res.status(404).json({ error: 'client not found' });
  res.json({ ok: true });
}
