import { CUSTOMERS } from '../data.js';
import { stats } from '../game.js';
import { LESSONS, skills, suggestions } from '../learning.js';
export default function Dashboard({ go, progress }) {
  const s = stats(CUSTOMERS, progress);
  const all = CUSTOMERS.map((c) => progress[c.id] || {});
  const got = skills(all);
  const cards = [[`${s.interviewed}/4`, 'Customers interviewed'], [`${s.requirements}/20`, 'Requirements discovered'],
    [s.satisfaction === null ? 'Not rated' : `${s.satisfaction}%`, 'Customer satisfaction (simulated)'],
    [`${s.completed}/4`, 'Completed projects'], [`₹${s.earnings}`, 'Earnings (simulated)']];
  return (
    <section>
      <h2>Your performance</h2>
      <div className="stats">{cards.map(([v, l]) => <p key={l}><b>{v}</b>{l}</p>)}</div>
      <h3>Skills demonstrated: {got.filter(Boolean).length}/6</h3>
      <ul className="lessons">{LESSONS.map(([t], i) => <li key={t}>{got[i] ? '✓ Practised' : '○ Not yet'}: {t}</li>)}</ul>
      <h3>What to improve</h3>
      <ul>{suggestions(all).map((t) => <li key={t}>{t}</li>)}</ul>
      <p><button className="primary" onClick={() => go('customers')}>Choose a customer</button></p>
    </section>
  );
}
