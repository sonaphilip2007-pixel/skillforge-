import { useState } from 'react';
import { ready, cost, negotiate, evaluate } from '../game.js';

export default function Project({ customer: c, state: s, save }) {
  const [msg, setMsg] = useState('');
  const picks = s.picks || [];
  const site = s.site || { title: '', color: '#b81f3f', text: {} };
  if (!ready(s.topics)) return <p className="panel">Step 1 and 2: interview the customer. Find at least 3 requirements, including the problem and budget.</p>;
  if (s.done) return (
    <div className="panel"><h3>Project complete</h3><p>Satisfaction {s.result.score}%. {s.result.notes}</p>
      <p>Simulated payment received: ₹{s.price}</p><Preview c={c} picks={picks} site={site} /></div>
  );
  const edit = (patch) => save({ ...s, site: { ...site, ...patch } });
  const toggle = (i) => save({ ...s, price: null, result: null, picks: picks.includes(i) ? picks.filter((x) => x !== i) : [...picks, i] });
  const why = s.why || '';
  function agree(e) {
    e.preventDefault();
    const price = Number(new FormData(e.target).get('price'));
    const problem = !picks.length ? 'Choose at least one feature.' : why.trim().length < 30 ? 'Explain your choices in at least 30 characters.' : negotiate(c, picks, price);
    setMsg(problem);
    if (!problem) save({ ...s, price });
  }
  function deliver() {
    if (site.title.trim().length < 3 || picks.some((i) => (site.text[i] || '').trim().length < 15))
      return setMsg('Add a headline (3+ characters) and at least 15 characters for every section.');
    const result = evaluate(c, s);
    setMsg('');
    save({ ...s, result, done: result.passed });
  }
  return (
    <div className="panel">
      <h3>Step 3: recommend features</h3>
      {c.features.map(([name, price], i) => (
        <label className="pick" key={name}><input type="checkbox" checked={picks.includes(i)} onChange={() => toggle(i)} />{name} (₹{price})</label>
      ))}
      <textarea value={why} onChange={(e) => save({ ...s, why: e.target.value })} placeholder="Why these, and why not the others?" aria-label="Justification" />
      <h3>Step 4: negotiate</h3>
      <p>Selected work: ₹{cost(c, picks)}</p>
      <form onSubmit={agree}><input name="price" type="number" placeholder="Your quote in ₹" aria-label="Your quote in rupees" /><button className="primary">Offer price</button></form>
      {s.price && <>
        <p>“Agreed at ₹{s.price}.”</p>
        <h3>Step 5: build the website</h3>
        <input value={site.title} onChange={(e) => edit({ title: e.target.value })} placeholder="Website headline" aria-label="Website headline" />
        <label className="pick">Theme colour <input type="color" value={site.color} onChange={(e) => edit({ color: e.target.value })} /></label>
        {picks.map((i) => <textarea key={i} value={site.text[i] || ''} onChange={(e) => edit({ text: { ...site.text, [i]: e.target.value } })} placeholder={`Write the content for: ${c.features[i][0]}`} aria-label={c.features[i][0]} />)}
        <Preview c={c} picks={picks} site={site} />
        <button className="primary" onClick={deliver}>Present to customer</button>
      </>}
      {s.result && <p role="status"><b>Step 6: feedback ({s.result.score}%).</b> {s.result.notes} Revise and present again.</p>}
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
