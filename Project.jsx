import { useState } from 'react';
import { ready, cost, negotiate } from '../game.js';
import { featureNote, priceTip } from '../learning.js';
import Submission, { Shots } from './Submission.jsx';

export default function Project({ customer: c, state: s, save }) {
  const [msg, setMsg] = useState('');
  const picks = s.picks || [];
  const site = s.site || { title: '', color: '#b81f3f', text: {} };
  if (!ready(s.topics)) return <p className="panel">Step 1 and 2: interview the customer. Find at least 3 requirements, including the problem and budget.</p>;
  if (s.done) return (
    <div className="panel"><h3>Project complete</h3><p>Satisfaction {s.result.score}%. {s.result.notes}</p>
      <p>Simulated payment received: ₹{s.price}</p>{s.sub?.link && <p>Your submitted link: {s.sub.link}</p>}<Shots list={s.sub?.shots} /></div>
  );
  const edit = (patch) => save({ ...s, site: { ...site, ...patch } });
  const toggle = (i) => save({ ...s, price: null, result: null, round: 0, picks: picks.includes(i) ? picks.filter((x) => x !== i) : [...picks, i] });
  const why = s.why || '';
  function agree(e) {
    e.preventDefault();
    const price = Number(new FormData(e.target).get('price'));
    const problem = !picks.length ? 'Choose at least one feature.' : why.trim().length < 30 ? 'Explain your choices in at least 30 characters.' : negotiate(c, picks, price);
    setMsg(`${problem} ${priceTip(problem)}`.trim());
    if (!problem) save({ ...s, price, features: picks.map((i) => c.features[i][2]) });
  }
  return (
    <div className="panel">
      <h3>Step 3: recommend features</h3>
      {!s.topics.includes('audience') && <p className="note">✗ You have not asked about the audience. Ask before choosing, so features suit real visitors.</p>}
      {c.features.map(([name, price], i) => (
        <label className="pick" key={name}><input type="checkbox" checked={picks.includes(i)} onChange={() => toggle(i)} />{name} (₹{price})</label>
      ))}
      {picks.map((i) => <p className="note" key={i}>{featureNote(c, i)}</p>)}
      <textarea value={why} onChange={(e) => save({ ...s, why: e.target.value })} placeholder="Why these, and why not the others?" aria-label="Justification" />
      <h3>Step 4: negotiate</h3>
      <p>Selected work: ₹{cost(c, picks)}</p>
      <form onSubmit={agree}><input name="price" type="number" placeholder="Your quote in ₹" aria-label="Your quote in rupees" /><button className="primary">Offer price</button></form>
      {s.price && <>
        <p>“Agreed at ₹{s.price}.” {s.price <= c.budget * 0.9 ? '✓ Fair: it covers your work and leaves the customer some room.' : '• Accepted, but close to their limit. Be ready to justify it.'}</p>
        <Submission customer={c} state={s} save={save} />
        <details>
          <summary>Optional beginner practice mode (not submitted or reviewed)</summary>
        <input value={site.title} onChange={(e) => edit({ title: e.target.value })} placeholder="Website headline" aria-label="Website headline" />
        <label className="pick">Theme colour <input type="color" value={site.color} onChange={(e) => edit({ color: e.target.value })} /></label>
        {picks.map((i) => <textarea key={i} value={site.text[i] || ''} onChange={(e) => edit({ text: { ...site.text, [i]: e.target.value } })} placeholder={`Write the content for: ${c.features[i][0]}`} aria-label={c.features[i][0]} />)}
        <Preview c={c} picks={picks} site={site} />
        </details>
      </>}
      {msg && <p role="alert">{msg}</p>}
    </div>
  );
}

function Preview({ c, picks, site }) {
  return (
    <div className="preview" style={{ borderColor: site.color }}>
      <h2 style={{ color: site.color }}>{site.title || 'Your headline'}</h2>
      {picks.map((i) => <section key={i}><h4>{c.features[i][0]}</h4><p>{site.text[i]}</p></section>)}
    </div>
  );
}
