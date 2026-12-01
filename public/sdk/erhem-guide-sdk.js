/**
 * Эрхэм найз — Ухаалаг хөтчийн клиент SDK (ES module, хамааралгүй).
 * Мобайл апп (WebView, React Native, Flutter web) болон вэбээс ашиглана.
 *
 *   import { ErhemGuideClient } from './erhem-guide-sdk.js';
 *   const guide = new ErhemGuideClient({ baseUrl: 'https://guide.clinico.mn', token });
 *   const stop = guide.subscribe((state) => render(state), { onCalled: (cur) => notify(cur) });
 *
 * Токенийг зөвхөн санах ойд хадгална (localStorage/sessionStorage-д хадгалахгүй).
 */
export class ErhemGuideClient {
  constructor({ baseUrl = '', token, fetchImpl } = {}) {
    if (!token) throw new Error('token шаардлагатай');
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.token = token;
    this.visitId = ErhemGuideClient.decodeToken(token)?.visit;
    if (!this.visitId) throw new Error('Үйлчлүүлэгчийн токен буруу');
    this._fetch = fetchImpl || globalThis.fetch.bind(globalThis);
  }

  /** Токены payload-ийг (гарын үсэг шалгахгүйгээр) уншина — зөвхөн visit ID авахад. */
  static decodeToken(token) {
    try {
      const b = token.split('.')[0].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(decodeURIComponent(escape(atob(b))));
    } catch { return null; }
  }

  async _req(method, path, body) {
    const res = await this._fetch(this.baseUrl + path, {
      method,
      headers: { Authorization: `Bearer ${this.token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data?.error?.message || `HTTP ${res.status}`);
      err.status = res.status; err.code = data?.error?.code;
      throw err;
    }
    return data;
  }

  /** Бүх мэдээлэл: phase ('pre' | 'in' | 'post' | 'closed'), current, upcoming, completed, pre, survey */
  getGuide() { return this._req('GET', `/api/v1/visits/${this.visitId}/guide`); }
  /** Эмнэлэгт ирээд бүртгүүлэх — ачаалал багатай цэгийн дараалалд автоматаар оруулна. */
  checkIn(location) { return this._req('POST', `/api/v1/visits/${this.visitId}/checkin`, { location }); }
  /** Байршил шинэчлэх (коридорын QR код уншуулах үед) — алхах хугацааг зөв тооцоход. */
  updateLocation(floor, wing) { return this._req('POST', `/api/v1/visits/${this.visitId}/location`, { location: { floor, wing } }); }
  /** Чиглүүлэгчийн «шилжих» саналыг хүлээн авах. */
  switchPoint(stepId, servicePointId) {
    return this._req('POST', `/api/v1/visits/${this.visitId}/steps/${stepId}/switch`, { service_point_id: servicePointId });
  }
  /** Ирэлтийн TAT: үйлчилгээ бүрийн хүлээлт / үйлчилгээ / нийт хугацаа, хариуны төлөв. */
  getTat() { return this._req('GET', `/api/v1/visits/${this.visitId}/tat`); }
  cancel() { return this._req('POST', `/api/v1/visits/${this.visitId}/cancel`); }
  /** Үйлчилгээний дараах сэтгэл ханамж: { overall, wait_rating, staff_rating, guide_rating, nps, step_ratings, tags, comment } */
  submitSurvey(survey) { return this._req('POST', `/api/v1/visits/${this.visitId}/survey`, survey); }

  /** Байгууллагын нийтийн ачаалал (токен шаардлагагүй). */
  static async orgLoad(baseUrl, orgId, fetchImpl = globalThis.fetch.bind(globalThis)) {
    const res = await fetchImpl(`${baseUrl.replace(/\/$/, '')}/api/v1/orgs/${encodeURIComponent(orgId)}/load`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  /**
   * Тогтмол шинэчлэлт. Дуудагдах үед onCalled, шат солигдох үед onPhase, хариу бэлэн болоход onResultReady дуудагдана.
   * Дараалал ойртох тусам илүү олон шалгана. Буцаах функц нь зогсооно.
   */
  subscribe(onState, { onCalled, onPhase, onResultReady, onError } = {}) {
    let stopped = false; let timer = null; let lastCalled = null; let lastPhase = null;
    let readySeen = null; // эхний ачааллаар аль хэдийн бэлэн байсныг мэдэгдэхгүй
    const loop = async () => {
      if (stopped) return;
      let delay = 15000;
      try {
        const s = await this.getGuide();
        onState?.(s);
        if (s.phase !== lastPhase) { if (lastPhase) onPhase?.(s.phase, s); lastPhase = s.phase; }
        const called = s.current?.status === 'called' ? s.current.step_id : null;
        if (called && called !== lastCalled) onCalled?.(s.current, s);
        lastCalled = called;
        const ready = (s.results || []).filter((r) => r.status === 'ready');
        if (readySeen) for (const r of ready) if (!readySeen.has(r.step_id)) onResultReady?.(r, s);
        readySeen = new Set(ready.map((r) => r.step_id));
        if (s.current?.status === 'called' || (s.current && s.current.wait_min <= 5)) delay = 5000;
        else if (s.phase === 'in') delay = 10000;
        else if (s.phase === 'closed') delay = (s.results || []).some((r) => r.status === 'pending') ? 30000 : 120000;
      } catch (e) {
        onError?.(e);
        if (e.status === 401) { stopped = true; return; }
      }
      timer = setTimeout(loop, delay);
    };
    loop();
    return () => { stopped = true; clearTimeout(timer); };
  }
}
