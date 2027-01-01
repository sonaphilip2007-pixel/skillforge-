import { useState } from 'react';
import { review } from '../game.js';

const shrink = (file) => new Promise((done, fail) => {
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, 700 / Math.max(img.width, img.height));
    const el = document.createElement('canvas');
    el.width = img.width * k; el.height = img.height * k;
    el.getContext('2d').drawImage(img, 0, 0, el.width, el.height);
    URL.revokeObjectURL(url);
    done(el.toDataURL('image/jpeg', 0.6));
  };
  img.onerror = fail;
  img.src = url;
});

const CHECKS = ['I tested it on a phone screen', 'Text is readable and buttons are easy to use', 'Every agreed feature is visible', 'I used no private information without permission'];

export default function Submission({ customer: c, state: s, save }) {
  const [msg, setMsg] = useState('');
  const sub = s.sub || {};
  const set = (patch) => save({ ...s, sub: { ...sub, ...patch } });
  async function addShots(e) {
    const list = [...e.target.files].slice(0, 3);
    e.target.value = '';
    try { set({ shots: await Promise.all(list.map(shrink)) }); setMsg(''); }
    catch { setMsg('That file could not be read as an image.'); }
  }
  function present() {
    const result = review(c, s);
    save({ ...s, result, done: result.passed, round: (s.round || 0) + (result.critique ? 1 : 0) });
  }
  return (
    <>
      <h3>Step 5: develop your website</h3>
      <p>Build a real website with HTML, CSS, JavaScript, React or any tool you like. Then come back and submit it.</p>
      <ul><li>Problem to solve: {c.answers.problem}</li><li>Audience: {c.answers.audience}</li><li>Content: {c.answers.content}</li></ul>
      <p className="note"><b>Simulated review.</b> SkillForge cannot open your link or look inside screenshots, files or ZIPs. It checks what you filled in and agreed, not the quality of your website.</p>
      <label>GitHub repository or live website link
        <input type="url" value={sub.link || ''} onChange={(e) => set({ link: e.target.value.trim() })} placeholder="https://" /></label>
      <label>Screenshots (up to 3; a new choice replaces them)
        <input type="file" accept="image/*" multiple onChange={addShots} /></label>
      <Shots list={sub.shots} />
      <label>Project files or ZIP (only the names are recorded; nothing is uploaded)
        <input type="file" multiple onChange={(e) => set({ files: [...e.target.files].map((f) => f.name).slice(0, 20) })} /></label>
      {sub.files?.length > 0 && <p>Recorded: {sub.files.join(', ')}</p>}
      {s.picks.map((i) => (
        <label key={i}>How does “{c.features[i][0]}” solve the customer’s problem, and where is it?
          <textarea value={sub.proof?.[i] || ''} onChange={(e) => set({ proof: { ...sub.proof, [i]: e.target.value } })} /></label>
      ))}
      <label>Your design and development decisions
        <textarea value={sub.why || ''} onChange={(e) => set({ why: e.target.value })} placeholder="Tools, layout, colours, and what you left out and why" /></label>
      <fieldset><legend>Self-evaluation</legend>
        {CHECKS.map((t) => <label className="pick" key={t}><input type="checkbox" checked={!!sub.checks?.[t]} onChange={(e) => set({ checks: { ...sub.checks, [t]: e.target.checked } })} />{t}</label>)}
      </fieldset>
      <details><summary>Example of a well-completed project (a different business)</summary>
        <p><b>Bakery, problem:</b> cake orders were forgotten. <b>Feature:</b> an order form on the home page, so each order has a name, date and size. <b>Decision:</b> no animation, because it slows phones and solves nothing. <b>Revision:</b> the customer could not find the button, so it moved to the top.</p>
      </details>
      {s.round > 0 && <label>What did you change after the feedback?
        <textarea value={sub.changes || ''} onChange={(e) => set({ changes: e.target.value })} /></label>}
      {s.result && <p role="status" className="note"><b>Step 6: {c.name} asks for revisions.</b> {s.result.notes}</p>}
      {msg && <p role="alert">{msg}</p>}
      <button className="primary" onClick={present}>{s.round ? 'Present revision' : 'Present to customer'}</button>
    </>
  );
}

export function Shots({ list = [] }) {
  return <div className="shots">{list.map((src, i) => <img key={i} src={src} alt={`Screenshot ${i + 1} of your website`} />)}</div>;
}
