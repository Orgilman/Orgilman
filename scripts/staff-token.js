// Ажилтны токен гаргах (туршилт, анхны тохиргоонд). Үйлдвэрлэлд HIS-ийн нэвтрэлтээс
// /api/v1/integration/staff-tokens-аар гаргана.
// Хэрэглээ: TOKEN_SECRET=... npm run token:staff -- <org_id> <user_id> <role>
import { loadConfig } from '../src/config.js';
import { issueStaffToken, STAFF_ROLES } from '../src/auth.js';

const [org = 'clinico', user = 'staff-1', role = 'admin'] = process.argv.slice(2);
if (!process.env.TOKEN_SECRET) { console.error('TOKEN_SECRET орчны хувьсагч шаардлагатай'); process.exit(1); }
if (!STAFF_ROLES.includes(role)) { console.error(`role: ${STAFF_ROLES.join(', ')}`); process.exit(1); }
console.log(issueStaffToken({ orgId: org, userId: user, role }, loadConfig()));
