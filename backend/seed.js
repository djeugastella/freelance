import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './src/models/User.js';
import Client from './src/models/Client.js';
import Project from './src/models/Project.js';
import Invoice from './src/models/Invoice.js';

dotenv.config();
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/fpm';

async function seed() {
  await mongoose.connect(uri);
  console.log('Connected to', uri);

  // Clear existing demo data
  await Promise.all([User.deleteMany({}), Client.deleteMany({}), Project.deleteMany({}), Invoice.deleteMany({})]);
  console.log('Cleared existing data');

  // Create demo user
  const passwordHash = await bcrypt.hash('demo', 10);
  const user = await User.create({ name: 'Demo User', email: 'demo@demo.com', passwordHash });
  console.log('Created user', user.email);

  // Clients
  const client1 = await Client.create({ userId: user._id, name: 'Acme Corp', email: 'contact@acme.com', company: 'Acme Corp', phone: '+41 44 000 0000' });
  const client2 = await Client.create({ userId: user._id, name: 'Beta Studio', email: 'hello@beta.studio', company: 'Beta Studio', phone: '+41 44 111 1111' });
  console.log('Created clients');

  // Projects
  const p1 = await Project.create({ userId: user._id, title: 'Site vitrine Acme', description: 'Développement d’un site vitrine responsive', status: 'done', tags: ['web','react'], link: 'https://acme.example', budget: 1200, clientId: client1._id });
  const p2 = await Project.create({ userId: user._id, title: 'Refonte UI Beta', description: 'Refonte UI/UX pour Beta Studio', status: 'in_progress', tags: ['design','frontend'], budget: 2500, clientId: client2._id });
  const p3 = await Project.create({ userId: user._id, title: 'Mini-API interne', description: 'API interne pour gestion de leads', status: 'pending', tags: ['api','node'], budget: 800 });
  console.log('Created projects');

  // Invoices
  const inv1 = await Invoice.create({ userId: user._id, clientId: client1._id, items: [{ label: 'Développement site', qty: 1, unitPrice: 1200 }], currency: 'EUR', total: 1200, status: 'paid' });
  const inv2 = await Invoice.create({ userId: user._id, clientId: client2._id, items: [{ label: 'Design system', qty: 1, unitPrice: 1500 }], currency: 'EUR', total: 1500, status: 'unpaid' });
  console.log('Created invoices');

  console.log('Seeding done. Demo user: demo@demo.com / demo');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
