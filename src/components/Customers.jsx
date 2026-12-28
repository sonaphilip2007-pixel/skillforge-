import Avatar from './Avatar.jsx';
import { CUSTOMERS } from '../data.js';
export default function Customers({ start }) {
  return (
    <section>
      <h2>Choose your customer</h2>
      <div className="grid">{CUSTOMERS.map((c) => (
        <article key={c.id}>
          <Avatar src={c.img} name={c.name} />
          <h3>{c.name}</h3>
          <p>Level {c.level}: {c.role}</p>
          <button className="primary" onClick={() => start(c.id)}>Start Mission</button>
        </article>
      ))}</div>
    </section>
  );
}
