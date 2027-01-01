import { CUSTOMERS } from '../data.js';
import Avatar from './Avatar.jsx';

export default function Welcome({ go }) {
  return (
    <section className="welcome">
      <h1>SkillForge</h1>
      <p>Practise being a freelance website designer. Find the real problem, make the decisions and defend them.</p>
      <button className="primary" onClick={() => go('dashboard')}>PLAY</button>
      <div className="lineup">{CUSTOMERS.map((c) => <Avatar key={c.id} src={c.img} name={c.name} />)}</div>
    </section>
  );
}
