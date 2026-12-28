const WORDS = {
  problem: ['problem','goal','why','struggl','challeng','purpose','troubl','difficult','hard','wrong','improve','achiev','help','bother'],
  audience: ['audience','who','customer','visitor','user','people','buyer','age','member','target'],
  content: ['page','content','photo','picture','feature','product','section','informat','list','show','include','sell'],
  budget: ['budget','cost','price','pay','money','spend','afford','₹','rupee','much'],
  deadline: ['deadline','when','time','launch','date','soon','week','month','ready','finish'],
};
const hit = (t, list) => list.some((w) => (w === '₹' ? t.includes(w) : new RegExp(`\\b${w}`, 'i').test(t)));

export function reply(c, text, state = {}) {
  const t = text.toLowerCase();
  const known = state.topics || [];
  if (/unnecessary|not (needed|necessary|suitable)|don.?t need|instead|recommend|suggest|avoid|skip|without/.test(t))
    return { text: /because|since|so that|which means|so you/.test(t) ? 'I see your reason. Put it in your recommendation and price it for me.' : c.pushback };
  let found = Object.keys(WORDS).filter((k) => hit(t, WORDS[k]));
  if (/how much|afford/.test(t)) found = ['budget'];
  if (!found.length && state.last && /more|explain|mean|really|example|go on|and\?|repeat|again/.test(t)) found = [state.last];
  if (found.length > 2) return { text: 'That is a lot at once. Ask me one or two things at a time, please.' };
  if (found.length) {
    const again = found.every((k) => known.includes(k)) ? 'As I told you: ' : '';
    return { text: again + found.map((k) => c.answers[k]).join(' '), topics: found, last: found[found.length - 1] };
  }
  if (/thank/.test(t)) return { text: 'You’re welcome. What else do you need from me?' };
  if (/\b(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(t)) return { text: 'Hello! What would you like to know?' };
  return { text: 'I’m not sure what you mean. Ask about my problem, visitors, content, budget or timing.' };
}

export const ready = (topics = []) => topics.length >= 3 && topics.includes('problem') && topics.includes('budget');
export const cost = (c, picks = []) => picks.reduce((n, i) => n + c.features[i][1], 0);

export function negotiate(c, picks, price) {
  const base = cost(c, picks);
  if (!(price > 0)) return 'Enter a price in rupees.';
  if (base > c.budget) return `Those features cost ₹${base}. My limit is ₹${c.budget}. Remove something.`;
  if (price > c.budget) return `I can’t pay ₹${price}. My limit is ₹${c.budget}.`;
  if (price < base) return `That is below the ₹${base} these features cost you. Charge fairly.`;
  return '';
}

export function evaluate(c, s) {
  const need = c.features.filter((f) => f[2]).length;
  const good = s.picks.filter((i) => c.features[i][2]).length;
  const extra = s.picks.length - good;
  const score = Math.max(0, Math.round((30 * s.topics.length) / 5 + (50 * good) / need + (s.price <= c.budget * 0.9 ? 20 : 12) - 25 * extra));
  const notes = [];
  if (good < need) notes.push('Something I need to solve my problem is missing.');
  if (extra) notes.push('You included something that does not solve my problem.');
  if (s.topics.length < 5) notes.push('You could have asked me more before building.');
  return { score, passed: score >= 70 && good === need, notes: notes.join(' ') || 'This solves my problem. Thank you!' };
}

export function stats(customers, progress) {
  const all = customers.map((c) => progress[c.id] || {});
  const done = all.filter((s) => s.done);
  const rated = all.filter((s) => s.result);
  return {
    interviewed: all.filter((s) => s.messages?.length).length,
    requirements: all.reduce((n, s) => n + (s.topics?.length || 0), 0),
    satisfaction: rated.length ? Math.round(rated.reduce((n, s) => n + s.result.score, 0) / rated.length) : null,
    completed: done.length,
    earnings: done.reduce((n, s) => n + s.price, 0),
  };
}

const CRITIQUE = {
  lakshmi: 'On my phone I must find the order steps at once, in large clear text. Check that and tell me what you changed.',
  nadia: 'My buyers use phones. Check that stock status is obvious without pinching or zooming, and tell me what you changed.',
  seojun: 'A first-year should see when and how to join immediately. Also check photo consent. What did you change?',
  kabir: 'Mum says check there is no home address anywhere, and make swap day easy to spot. What did you change?',
};

export function review(c, s) {
  const sub = s.sub || {};
  const base = evaluate(c, s);
  const gaps = [];
  if (!/^https:\/\/[^\s.]+\.\S+/.test(sub.link || '') && !sub.files?.length) gaps.push('Give me an https link or your project files.');
  if (!sub.shots?.length) gaps.push('Add at least one screenshot.');
  if (s.picks.some((i) => (sub.proof?.[i] || '').trim().length < 20)) gaps.push('Explain where and how each agreed feature appears (20+ characters each).');
  if ((sub.why || '').trim().length < 80) gaps.push('Explain your design and development decisions (80+ characters).');
  if (gaps.length) return { score: base.score, passed: false, notes: gaps.join(' ') };
  if (!base.passed) return base;
  if (!s.round) return { score: base.score, passed: false, critique: true, notes: CRITIQUE[c.id] };
  if ((sub.changes || '').trim().length < 40) return { score: base.score, passed: false, critique: true, notes: `${CRITIQUE[c.id]} Describe your revision in 40+ characters.` };
  return { score: base.score, passed: true, notes: 'Thank you. You answered my feedback, so I accept the project.' };
}
