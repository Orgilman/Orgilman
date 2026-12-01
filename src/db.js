// SQLite схем. Өвчтөний мэдээллийн ангиллыг баганын тайлбараар тэмдэглэв:
//   [ЭМ]  — эрүүл мэндийн мэдээлэл (ХХМХ тухай хуулийн 4.1.15)
//   [ХМ]  — хувийн мэдээлэл
// Энэ систем нэр, РД, утас хадгалахгүй. Үйлчлүүлэгчийг зөвхөн нууц UUID (patient_ref)-ээр танина.
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const SCHEMA = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS organizations (
  id   TEXT PRIMARY KEY,
  name TEXT NOT NULL
);

-- Үйлчилгээний төрөл (цус авах, ЭХО, рентген, эмчийн үзлэг ...)
CREATE TABLE IF NOT EXISTS service_types (
  id              TEXT PRIMARY KEY,
  org_id          TEXT NOT NULL REFERENCES organizations(id),
  code            TEXT NOT NULL,
  name            TEXT NOT NULL,
  default_minutes REAL NOT NULL,              -- түүх байхгүй үед ашиглах дундаж үйлчилгээний хугацаа
  comfort_minutes REAL NOT NULL DEFAULT 15,   -- үйлчлүүлэгчид тухтай гэж тооцох хүлээлтийн дээд хязгаар
  tat_target_min  REAL,                       -- TAT зорилт: дараалалд орсноос үйлчилгээ дуусах хүртэл (NULL бол comfort + default)
  result_target_min REAL,                     -- хариу гарах TAT зорилт (үйлчилгээ дууссанаас хариу баталгаажих хүртэл). NULL = хариугүй үйлчилгээ
  priority        INTEGER NOT NULL DEFAULT 0, -- их тоотой нь түрүүлж (жишээ нь өлөн үед цус өгөх)
  prep_tips       TEXT NOT NULL DEFAULT '[]', -- JSON: бэлтгэлийн зөвлөмжүүд
  UNIQUE (org_id, code)
);

-- Үйлчилгээ үзүүлэх цэг (өрөө, кабинет, касс)
CREATE TABLE IF NOT EXISTS service_points (
  id              TEXT PRIMARY KEY,
  org_id          TEXT NOT NULL REFERENCES organizations(id),
  service_type_id TEXT NOT NULL REFERENCES service_types(id),
  name            TEXT NOT NULL,
  room            TEXT NOT NULL,
  floor           INTEGER NOT NULL DEFAULT 1,
  wing            TEXT NOT NULL DEFAULT 'A',
  staff_count     INTEGER NOT NULL DEFAULT 1 CHECK (staff_count >= 0),
  is_open         INTEGER NOT NULL DEFAULT 1 CHECK (is_open IN (0, 1))
);
CREATE INDEX IF NOT EXISTS ix_points_type ON service_points(org_id, service_type_id);

-- Үйлчлүүлэгчийн нэг удаагийн ирэлт
CREATE TABLE IF NOT EXISTS visits (
  id            TEXT PRIMARY KEY,
  org_id        TEXT NOT NULL REFERENCES organizations(id),
  patient_ref   TEXT NOT NULL,   -- [ХМ] Эрхэм найз хэрэглэгчийн нууц UUID. Нэр/РД хадгалахгүй
  status        TEXT NOT NULL CHECK (status IN ('planned','active','completed','cancelled')),
  scheduled_at  TEXT,            -- [ЭМ] цаг захиалга
  checked_in_at TEXT,
  completed_at  TEXT,
  current_floor INTEGER,
  current_wing  TEXT,
  created_at    TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_visits_org ON visits(org_id, status);

-- Ирэлтийн алхам бүр = нэг үйлчилгээ. Урсгалын бүх цагийг энд бүртгэнэ. [ЭМ]
CREATE TABLE IF NOT EXISTS visit_steps (
  id                 TEXT PRIMARY KEY,
  visit_id           TEXT NOT NULL REFERENCES visits(id),
  org_id             TEXT NOT NULL REFERENCES organizations(id),
  service_type_id    TEXT NOT NULL REFERENCES service_types(id),
  service_point_id   TEXT REFERENCES service_points(id),
  point_locked       INTEGER NOT NULL DEFAULT 0, -- 1 бол тодорхой эмч/өрөөнд захиалсан, чиглүүлэгч солихгүй
  requires           TEXT NOT NULL DEFAULT '[]', -- JSON: өмнө нь дуусах ёстой үйлчилгээний кодууд
  status             TEXT NOT NULL CHECK (status IN ('pending','queued','called','in_service','done','skipped')),
  ticket_no          TEXT,
  predicted_wait_min REAL,  -- дараалалд ороход таамагласан хүлээлт (таамаглалын нарийвчлалыг хэмжихэд)
  queued_at          TEXT,
  called_at          TEXT,
  started_at         TEXT,
  ended_at           TEXT,
  result_ready_at    TEXT   -- [ЭМ] хариу баталгаажсан цаг (HIS/LIS-ээс). Хариуны утгыг энэ системд хадгалахгүй
);
CREATE INDEX IF NOT EXISTS ix_steps_visit ON visit_steps(visit_id);
CREATE INDEX IF NOT EXISTS ix_steps_point_status ON visit_steps(service_point_id, status);
CREATE INDEX IF NOT EXISTS ix_steps_point_ended ON visit_steps(service_point_id, ended_at);
CREATE INDEX IF NOT EXISTS ix_steps_org_ended ON visit_steps(org_id, ended_at);

CREATE TABLE IF NOT EXISTS ticket_counters (
  service_point_id TEXT NOT NULL,
  day              TEXT NOT NULL,
  last_no          INTEGER NOT NULL,
  PRIMARY KEY (service_point_id, day)
);

-- Үйлчилгээний дараах сэтгэл ханамж
CREATE TABLE IF NOT EXISTS surveys (
  id             TEXT PRIMARY KEY,
  visit_id       TEXT NOT NULL UNIQUE REFERENCES visits(id),
  org_id         TEXT NOT NULL REFERENCES organizations(id),
  overall        INTEGER NOT NULL CHECK (overall BETWEEN 1 AND 5),
  wait_rating    INTEGER CHECK (wait_rating BETWEEN 1 AND 5),
  staff_rating   INTEGER CHECK (staff_rating BETWEEN 1 AND 5),
  guide_rating   INTEGER CHECK (guide_rating BETWEEN 1 AND 5),
  nps            INTEGER CHECK (nps BETWEEN 0 AND 10),
  step_ratings   TEXT NOT NULL DEFAULT '{}', -- JSON {step_id: 1..5}
  tags           TEXT NOT NULL DEFAULT '[]', -- JSON
  comment        TEXT,                        -- [ЭМ] чөлөөт текстэд эрүүл мэндийн мэдээлэл орж болзошгүй
  needs_followup INTEGER NOT NULL DEFAULT 0,
  created_at     TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ix_surveys_org ON surveys(org_id, created_at);

-- Аудитын бүртгэл: зөвхөн мөр нэмнэ. Засах, устгахыг trigger-ээр хориглоно.
CREATE TABLE IF NOT EXISTS audit_log (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  timestamp     TEXT NOT NULL,
  org_id        TEXT NOT NULL,
  actor_type    TEXT NOT NULL CHECK (actor_type IN ('patient','staff','integration','system')),
  actor_id      TEXT NOT NULL,
  patient_ref   TEXT,
  action        TEXT NOT NULL CHECK (action IN ('create','read','update','delete','print','export')),
  resource_type TEXT NOT NULL,
  resource_id   TEXT NOT NULL,
  changes       TEXT,
  ip_address    TEXT
);
CREATE INDEX IF NOT EXISTS ix_audit_org ON audit_log(org_id, timestamp);
CREATE TRIGGER IF NOT EXISTS audit_no_update BEFORE UPDATE ON audit_log
  BEGIN SELECT RAISE(ABORT, 'audit_log is append-only'); END;
CREATE TRIGGER IF NOT EXISTS audit_no_delete BEFORE DELETE ON audit_log
  BEGIN SELECT RAISE(ABORT, 'audit_log is append-only'); END;
`;

export function openDb(path = ':memory:') {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec('PRAGMA journal_mode = WAL;');
  migrate(db);
  db.exec(SCHEMA);
  return db;
}

/** Хуучин өгөгдлийн санд шинэ баганыг нэмнэ (CREATE TABLE IF NOT EXISTS нь баганыг нэмдэггүй). */
function migrate(db) {
  const hasTable = (t) => !!db.prepare(`SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?`).get(t);
  const ensure = (table, col, ddl) => {
    if (!hasTable(table)) return;
    if (!db.prepare(`PRAGMA table_info(${table})`).all().some((c) => c.name === col)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
  };
  ensure('service_types', 'tat_target_min', 'tat_target_min REAL');
  ensure('service_types', 'result_target_min', 'result_target_min REAL');
  ensure('visit_steps', 'result_ready_at', 'result_ready_at TEXT');
}

/** Олон бичилтийг нэг транзакцид гүйцэтгэнэ. */
export function tx(db, fn) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export const parseJson = (s, fallback) => {
  try { return s ? JSON.parse(s) : fallback; } catch { return fallback; }
};
