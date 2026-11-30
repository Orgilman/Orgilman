// Үйлдвэрлэлийн сервер. Өгөгдлийн сан хоосон бол зөвхөн бүтэц (үйлчилгээ, цэг)-ийг үүсгэнэ.
import { createServer } from 'node:http';
import { loadConfig } from './config.js';
import { openDb } from './db.js';
import { createApp } from './app.js';
import { seedOrg } from './seed.js';

const cfg = loadConfig({ logRequests: true });
const db = openDb(cfg.dbPath);
if (!db.prepare('SELECT 1 FROM organizations LIMIT 1').get()) {
  seedOrg(db, process.env.DEFAULT_ORG_ID || 'clinico', process.env.DEFAULT_ORG_NAME || 'Клинико эмнэлэг');
  console.log('Анхны бүтэц (үйлчилгээний төрөл, цэг) үүсгэв');
}
const server = createServer(createApp({ db, cfg }));
server.listen(cfg.port, () => console.log(`Ухаалаг хөтөч http://localhost:${cfg.port} дээр ажиллаж байна`));

const shutdown = () => server.close(() => { db.close(); process.exit(0); });
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
