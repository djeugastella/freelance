import User from '../models/User.js';
import Project from '../models/Project.js';
import Invoice from '../models/Invoice.js';

export async function meController(req, res) {
  const user = await User.findById(req.user.id).select('name email createdAt');
  res.json(user);
}

export async function statsController(req, res) {
  const [projects, invoices] = await Promise.all([
    Project.countDocuments({ userId: req.user.id }),
    Invoice.find({ userId: req.user.id })
  ]);
  const revenue = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.total, 0);
  res.json({ projects, invoices: invoices.length, revenue });
}
