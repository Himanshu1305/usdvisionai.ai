import { json, learner, signAny } from './_cert';
import { FINALS } from './_final_banks';

function rand(n: number): number { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function shuffle<T>(x: T[]): T[] { const a = x.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// POST (signed in) { course: 'D' | 'B' } -> { attempt, questions: [{ q, d, o: [...] }] }
// Draws 15 questions; one item from each critical group is always included.
export const onRequestPost = async (context: any): Promise<Response> => {
  const secret = (context.env || {}).CERT_SIGNING_SECRET;
  if (!secret) return json({ error: 'The final assessment is not enabled yet.' }, 503);
  const who = await learner(context);
  if (who instanceof Response) return who;
  let b: any = {};
  try { b = await context.request.json(); } catch { /* handled below */ }
  const c = String(b?.course || '');
  const F = FINALS[c];
  if (!F) return json({ error: 'Unknown course.' }, 400);
  const picked: typeof F.BANK = [];
  for (const d of Object.keys(F.DRAW)) {
    const pool = F.BANK.filter((q) => q.d === d);
    const groups = Array.from(new Set(pool.filter((q) => q.crit).map((q) => q.crit)));
    const crit = groups.map((g) => shuffle(pool.filter((q) => q.crit === g))[0]);
    const rest = shuffle(pool.filter((q) => !q.crit)).slice(0, F.DRAW[d] - crit.length);
    picked.push(...shuffle(crit.concat(rest)));
  }
  const perms = picked.map((q) => shuffle(q.o.map((_, i) => i)));
  const attempt = await signAny(secret, { k: 'A', c, u: who.marker, t: Date.now(), q: picked.map((q) => q.id), p: perms });
  return json({ attempt, questions: picked.map((q, i) => ({ q: q.q, d: q.d, o: perms[i].map((j) => q.o[j]) })) });
};
