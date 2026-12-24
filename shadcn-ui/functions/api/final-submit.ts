import { SUPABASE_ANON, json, learner, signAny, verifyAny } from './_cert';
import { FINALS } from './_final_banks';

// POST (signed in) { attempt, answers: number[], capstone: {...} }
// -> scored result; on a pass, a signed pass token for the course certificate.
export const onRequestPost = async (context: any): Promise<Response> => {
  const secret = (context.env || {}).CERT_SIGNING_SECRET;
  if (!secret) return json({ error: 'The final assessment is not enabled yet.' }, 503);
  const who = await learner(context);
  if (who instanceof Response) return who;
  let b: any;
  try { b = await context.request.json(); } catch { return json({ error: 'Invalid request.' }, 400); }
  const at = await verifyAny(secret, b?.attempt);
  const F = at ? FINALS[at.c] : null;
  if (!at || at.k !== 'A' || !F) return json({ error: 'This attempt is not valid. Please start again.' }, 400);
  if (at.u !== who.marker) return json({ error: 'This attempt belongs to another account.' }, 403);
  if (Date.now() - Number(at.t) > 3 * 3600 * 1000) return json({ error: 'This attempt has expired. Please start a new one.', restart: true }, 400);
  // Each attempt can be submitted once: the account remembers the last attempt it submitted, per course.
  if (Number(who.meta?.[F.metaKey] || 0) >= Number(at.t)) return json({ error: 'This attempt was already submitted. Start a new attempt for a fresh set of questions.', restart: true }, 409);
  try {
    await fetch(`${who.supa}/auth/v1/user`, { method: 'PUT', headers: { apikey: SUPABASE_ANON, Authorization: who.auth, 'Content-Type': 'application/json' }, body: JSON.stringify({ data: { [F.metaKey]: Number(at.t) } }) });
  } catch { /* scoring still proceeds */ }
  const answers: any[] = Array.isArray(b?.answers) ? b.answers : [];

  let right = 0, critOk = true;
  const byDomain: Record<string, { right: number; of: number }> = {};
  const review = at.q.map((id: string, i: number) => {
    const q = F.BANK.find((x) => x.id === id);
    if (!q) return null;
    const perm: number[] = at.p[i];
    const shown = Number(answers[i]);
    const chosen = Number.isInteger(shown) && shown >= 0 && shown < perm.length ? perm[shown] : -1;
    const ok = chosen === q.a;
    if (ok) right++;
    if (q.crit && !ok) critOk = false;
    byDomain[q.d] = byDomain[q.d] || { right: 0, of: 0 };
    byDomain[q.d].of++; if (ok) byDomain[q.d].right++;
    return { ok, crit: !!q.crit, correct: perm.indexOf(q.a), why: q.why };
  });

  const cap = F.scoreCapstone(b?.capstone || {});
  const passed = right >= F.PASS_MARK && critOk && cap.score >= F.CAPSTONE_PASS && cap.critical;
  const reasons: string[] = [];
  if (right < F.PASS_MARK) reasons.push(`The test needs ${F.PASS_MARK} of ${at.q.length}; you scored ${right}.`);
  if (!critOk) reasons.push(F.critText);
  if (cap.score < F.CAPSTONE_PASS) reasons.push(`The capstone needs ${F.CAPSTONE_PASS} of 100; you scored ${cap.score}.`);
  if (!cap.critical) reasons.push(F.capCritText);

  const d = new Date().toISOString().slice(0, 10);
  const pass = passed ? await signAny(secret, { k: 'P', c: at.c, u: who.marker, s: right, cs: cap.score, d }) : null;
  return json({
    passed, pass, right, of: at.q.length, capstone: cap.score, capstoneParts: cap.parts,
    domains: Object.keys(byDomain).map((k) => ({ name: F.DOMAINS[k], right: byDomain[k].right, of: byDomain[k].of })),
    review, reasons,
  });
};
