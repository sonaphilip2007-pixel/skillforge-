import { CUSTOMERS } from '../data.js';
import Avatar from './Avatar.jsx';
import previewImage from '../../welcome-preview.png';

export default function Welcome({ go }) {
  return (
    <section className="welcome">
      <h1>SkillForge</h1>
      <p>Practise being a freelance website designer. Find the real problem, make the decisions and defend them.</p>
      <button className="primary" onClick={() => go('dashboard')}>PLAY</button>
      <img className="welcome-preview" src={previewImage} alt="Preview of the SkillForge app" loading="lazy" />
      <div className="lineup">{CUSTOMERS.map((c) => <Avatar key={c.id} src={c.img} name={c.name} />)}</div>
    </section>
  );
}
