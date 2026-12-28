import { CUSTOMERS } from '../data.js';
import { stats } from '../game.js';
export default function Dashboard({ go, progress }) {
  const s = stats(CUSTOMERS, progress);
  const cards = [[`${s.interviewed}/4`, 'Customers interviewed'], [`${s.requirements}/20`, 'Requirements discovered'],
    [s.satisfaction === null ? 'Not rated' : `${s.satisfaction}%`, 'Customer satisfaction (simulated)'],
    [`${s.completed}/4`, 'Completed projects'], [`₹${s.earnings}`, 'Earnings (simulated)']];
  return (
    <section>
      <h2>Your performance</h2>
      <div className="stats">{cards.map(([v, l]) => <p key={l}><b>{v}</b>{l}</p>)}</div>
      <p><button className="primary" onClick={() => go('customers')}>Choose a customer</button></p>
    </section>
  );
}
