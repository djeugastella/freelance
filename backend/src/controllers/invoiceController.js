import Invoice from '../models/Invoice.js';

export async function list(req, res) {
  const items = await Invoice.find({ userId: req.user.id });
  res.json(items);
}

export async function getOne(req, res) {
  const item = await Invoice.findOne({ _id: req.params.id, userId: req.user.id });
  if (!item) return res.status(404).json({ error: 'invoice not found' });
  res.json(item);
}

export async function create(req, res) {
  const payload = { ...req.body, userId: req.user.id };
  payload.total = (payload.items || []).reduce((s, it) => s + (it.qty || 0) * (it.unitPrice || 0), 0);
  const item = await Invoice.create(payload);
  res.status(201).json(item);
}

export async function update(req, res) {
  if (req.body.items) {
    req.body.total = req.body.items.reduce((s, it) => s + (it.qty || 0) * (it.unitPrice || 0), 0);
  }
  const item = await Invoice.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  if (!item) return res.status(404).json({ error: 'invoice not found' });
  res.json(item);
}

export async function remove(req, res) {
  const r = await Invoice.deleteOne({ _id: req.params.id, userId: req.user.id });
  if (!r.deletedCount) return res.status(404).json({ error: 'invoice not found' });
  res.json({ ok: true });
}

export async function pdf(req, res) {
  const inv = await Invoice.findOne({ _id: req.params.id, userId: req.user.id }).populate('clientId');
  if (!inv) return res.status(404).json({ error: 'invoice not found' });
  const html = `<!doctype html><html><body>
    <h1>Invoice ${inv._id}</h1>
    <p>Client: ${inv.clientId?.name || ''}</p>
    <p>Total: ${inv.total} ${inv.currency}</p>
    <ul>${(inv.items||[]).map(i => `<li>${i.label} x ${i.qty} @ ${i.unitPrice}</li>`).join('')}</ul>
  </body></html>`;
  res.setHeader('Content-Type','application/pdf; charset=utf-8');
  res.setHeader('Content-Disposition','inline; filename="invoice.pdf"');
  res.send(Buffer.from(html, 'utf-8'));
}
