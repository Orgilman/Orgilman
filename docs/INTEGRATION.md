# Эрхэм найз апп болон HIS-тэй холбох

```
 HIS (захиалга) ──┐                         ┌── webhook ──> Эрхэм найз backend (push мэдэгдэл, CRM)
                  ▼                         │
 Эрхэм найз ── /integration/visits ──> Ухаалаг хөтөч сервер <── /staff/* ── Ажилтны самбар / HIS
 backend             (patient_token)        ▲
                                            │ /visits/:id/*  (Bearer patient_token)
 Эрхэм найз апп ── WebView /app/ эсвэл SDK ─┘
```

## 1. Ирэлт үүсгэх (сервер ↔ сервер)

Цаг захиалга эсвэл HIS-ийн эмчийн захиалга үүсэхэд Эрхэм найз backend дуудна:

```http
POST /api/v1/integration/visits
X-Api-Key: <INTEGRATION_API_KEYS-ийн түлхүүр>
Content-Type: application/json

{
  "patient_ref": "1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed",   // нууц UUID — нэр, РД бүү илгээ
  "scheduled_at": "2026-12-01T01:30:00Z",
  "steps": [
    { "service_code": "LAB" },
    { "service_code": "US" },
    { "service_code": "GP", "requires": ["LAB", "US"], "service_point_id": "clinico-p401" },
    { "service_code": "PAY" }
  ]
}
```

Хариу: `201 { "visit_id": "…", "patient_token": "…" }`. `service_point_id` өгвөл тухайн өрөө/эмчид түгжинэ.
Токены хугацаа дууссан бол `POST /api/v1/integration/visits/:id/token`-оор шинээр авна.

Үйлчилгээний кодууд (анхны тохиргоо): `LAB` цус/дээж, `US` ЭХО, `XRAY` рентген, `ECG` ЭКГ, `GP` эмчийн үзлэг, `PAY` төлбөр.

## 2. Апп-д суулгах

### А. WebView (хамгийн хялбар)

```jsx
// React Native
import { WebView } from 'react-native-webview';

<WebView
  source={{ uri: `https://guide.clinico.mn/app/#token=${patientToken}` }}
  onMessage={(e) => {
    const msg = JSON.parse(e.nativeEvent.data);       // { source:'erhem-guide', type, ... }
    if (msg.type === 'called') showLocalNotification(`Таны ээлж: ${msg.room} тоот`);
    if (msg.type === 'phase' && msg.phase === 'closed') navigation.goBack();
  }}
/>
```

Fragment (`#token=`) сервер рүү явахгүй, логт үлдэхгүй; апп уншаад хаягийн мөрөөс арилгана.
Эсвэл ачаалсны дараа `injectJavaScript("window.postMessage({type:'erhem-guide:token', token:'…'}, location.origin)")`.

Апп-аас native руу илгээх мессежүүд: `ready`, `phase` (`pre|in|post|closed`), `called` (`room, floor, ticket_no`), `survey_submitted`.
iOS WKWebView: `window.webkit.messageHandlers.erhemGuide`, Android: `window.ErhemNaizBridge.postMessage`.

### Б. Native UI + SDK / REST

`public/sdk/erhem-guide-sdk.js` (ES module):

```js
import { ErhemGuideClient } from './erhem-guide-sdk.js';
const guide = new ErhemGuideClient({ baseUrl: 'https://guide.clinico.mn', token });
const stop = guide.subscribe(render, { onCalled: (cur) => notify(cur), onPhase: (p) => console.log(p) });
await guide.checkIn({ floor: 1, wing: 'A' });
await guide.submitSurvey({ overall: 5, nps: 9, tags: ['Хурдан шуурхай'] });
```

| Метод | Зам | Тайлбар |
|---|---|---|
| GET | `/api/v1/visits/:id/guide` | бүх мэдээлэл: `phase`, `pre`, `current`, `upcoming`, `completed`, `alerts`, `survey` |
| POST | `/api/v1/visits/:id/checkin` | `{ location?: { floor, wing } }` — ирлээ, дараалалд орох |
| POST | `/api/v1/visits/:id/location` | `{ location: { floor, wing } }` — коридорын QR уншуулахад |
| POST | `/api/v1/visits/:id/steps/:stepId/switch` | `{ service_point_id }` — шилжих саналыг хүлээн авах |
| POST | `/api/v1/visits/:id/cancel` | ирэлт цуцлах |
| POST | `/api/v1/visits/:id/survey` | `{ overall*, wait_rating, staff_rating, guide_rating, nps, step_ratings{stepId:1-5}, tags[], comment }` |
| GET | `/api/v1/visits/:id/tat` | өөрийн ирэлтийн TAT (үйлчилгээ бүрээр), хариуны төлөв |
| GET | `/api/v1/orgs/:org/load` | нийтийн ачаалал (токен шаардлагагүй) — апп нүүрний виджет |

Бүх хүсэлт `Authorization: Bearer <patient_token>`.

## 3. Webhook (push мэдэгдэл, CRM)

`EVENTS_WEBHOOK_URL` тохируулбал дараах үйл явдлууд POST-оор очно. `X-Guide-Signature: sha256=<HMAC(EVENTS_WEBHOOK_SECRET, body)>`-ээр баталгаажуулна.

| type | Хэзээ | Хэрэглээ |
|---|---|---|
| `step.queued` | дараалалд орсон | «Таны дугаар LAB-105-005, 105 тоот» push |
| `step.called` | ажилтан дуудсан | **«Таны ээлж ирлээ»** push |
| `step.rerouted` | өрөө солигдсон | шинэ өрөөний мэдэгдэл |
| `step.started / finished / skipped` | | |
| `step.result_ready` | LIS/HIS хариу баталгаажсан | «Таны шинжилгээний хариу гарлаа» push |
| `visit.completed` | бүх үйлчилгээ дууссан | үнэлгээний урилга push |
| `survey.submitted` | үнэлгээ ирсэн | CRM, чанарын алба (`needs_followup` бол эргэн холбогдох) |

Payload-д зөвхөн ID, `patient_ref`, төлөв, оноо орно. Сэтгэгдлийн текстийг дараах API-аар татна.

## 4. Сэтгэл ханамжийг систем рүү татах

```http
GET /api/v1/integration/surveys?since=2026-11-01T00:00:00Z&limit=500
GET /api/v1/integration/analytics?days=30
X-Api-Key: …
```

Экспорт бүр аудитын бүртгэлд (`action = export`) бичигдэнэ.

## 5. TAT (HIS)

Дэлгэрэнгүй: [TAT.md](TAT.md).

| Метод | Зам | Тайлбар |
|---|---|---|
| POST | `/api/v1/integration/steps/:stepId/events` | `{ action: call\|start\|finish\|skip\|result, at? }` — HIS/LIS-ийн бодит цагаар |
| GET | `/api/v1/integration/visits/:id/tat` | нэг ирэлтийн TAT (аудиттай) |
| GET | `/api/v1/integration/tat?days=30&service=LAB` | нэгтгэсэн TAT тайлан |

## 6. Ажилтан

HIS-ийн нэвтрэлтээс ажилтны токен авна:

```http
POST /api/v1/integration/staff-tokens
X-Api-Key: …
{ "user_id": "nurse-17", "role": "nurse" }     // reception | nurse | doctor | lab | cashier | admin
```

Самбар: `https://guide.clinico.mn/staff/#token=<staff_token>`. HIS өөрөө дараалал удирдах бол:

| Метод | Зам | Эрх |
|---|---|---|
| GET | `/api/v1/staff/board` | бүх ажилтан |
| POST | `/api/v1/staff/steps/:stepId/{call,start,finish,skip}` | бүх ажилтан |
| PATCH | `/api/v1/staff/points/:id` `{ is_open, staff_count }` | admin, reception, nurse |
| POST | `/api/v1/staff/steps/:stepId/result` | lab, doctor, nurse, admin |
| GET | `/api/v1/staff/tat?days=7&service=` | бүх ажилтан |
| GET | `/api/v1/staff/analytics?days=7` | admin |

## 7. Байршуулалт

```bash
cp .env.example .env    # TOKEN_SECRET, INTEGRATION_API_KEYS, EVENTS_WEBHOOK_* -г бөглөнө
NODE_ENV=production npm start
```

SQLite файлыг (`DB_PATH`) байнгын диск (Railway volume гэх мэт) дээр байрлуулна. Анх ажиллахад хоосон бол
үйлчилгээний төрөл, өрөөнүүдийг `src/seed.js`-ийн `SERVICE_TYPES`, `SERVICE_POINTS`-ээс үүсгэнэ — эмнэлгийн
бодит өрөө, давхар, үйлчилгээнд тааруулж засна уу.
