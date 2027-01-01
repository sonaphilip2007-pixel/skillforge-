import { useEffect, useRef, useState } from 'react';
import { TOPICS } from '../data.js';
import { reply } from '../game.js';
import Project from './Project.jsx';
import { LESSONS, coach } from '../learning.js';
import Avatar from './Avatar.jsx';
export default function Conversation({ customer: c, state, save, go }) {
  const [text, setText] = useState('');
  const [sure, setSure] = useState(false);
  const log = useRef(null);
  const messages = [{ from: 'them', text: c.opening }, ...(state.messages || [])];
  const topics = state.topics || [];
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages.length, state.learned]);
  function send(e) {
    e.preventDefault();
    const mine = text.trim();
    if (!mine) return;
    const r = reply(c, mine, state);
    save({
      ...state, last: r.last || state.last,
      messages: [...(state.messages || []), { from: 'me', text: mine }, { from: 'them', text: r.text }, { from: 'coach', text: coach(mine, r, state) }],
      topics: [...new Set([...topics, ...(r.topics || [])])],
    });
    setText('');
  }
  if (!state.learned && !state.messages?.length) return (
    <section>
      <h2>Before you meet {c.name}</h2>
      <ol className="lessons">{LESSONS.map(([t, d]) => <li key={t}><b>{t}</b><br />{d}</li>)}</ol>
      <button className="primary" onClick={() => save({ ...state, learned: true })}>Start the interview</button>
    </section>
  );
  return (
    <section className="chat">
      <div className="who">
        <Avatar src={c.img} name={c.name} />
        <h2>{c.name}</h2>
        <p>Level {c.level}: {c.role}</p>
        <p className="tag">Scripted customer (not real AI)</p>
        <ul>{Object.entries(TOPICS).map(([k, v]) => <li key={k} className={topics.includes(k) ? 'done' : ''}>{topics.includes(k) ? '✓' : '○'} {v}</li>)}</ul>
        <button onClick={() => go('customers')}>Back to customers</button>
        <button onClick={() => { if (sure) { save({}); setSure(false); } else setSure(true); }}>{sure ? 'Confirm: erase this customer’s project' : 'Restart customer'}</button>
      </div>
      <div className="talk">
        <div className="log" ref={log} aria-live="polite">
          {messages.map((m, i) => <p key={i} className={m.from}><b>{m.from === 'me' ? 'You' : m.from === 'coach' ? 'Coach (rule-based)' : c.name}</b>{m.text}</p>)}
        </div>
        <form onSubmit={send}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a question or explain a decision" aria-label="Your message" />
          <button className="primary">Send</button>
        </form>
        <Project customer={c} state={state} save={save} />
      </div>
    </section>
  );
}
