import { useState } from 'react';
import { MENTOR_IMG, TOPICS } from '../data.js';
import Avatar from './Avatar.jsx';
const HINTS = {
  problem: 'What is going wrong for them today? A website is only useful if it changes that.',
  audience: 'Picture the visitor. Do you know who they are yet?',
  content: 'What do they already have that could go on a page? What is missing?',
  budget: 'Could your idea be too expensive? How would you find out?',
  deadline: 'What has to work on day one, and what can wait?',
};
export default function Mentor({ screen, asked }) {
  const [open, setOpen] = useState(false);
  const missing = Object.keys(TOPICS).find((k) => !asked.includes(k));
  const tip = screen === 'chat'
    ? (missing ? HINTS[missing] : 'You have the facts. Which requested feature would you challenge, and why?')
    : screen === 'customers' ? 'Pick a customer. Listen for the problem behind the request.'
    : 'Good designers ask before they build. Ready to practise?';
  return (
    <aside className="mentor">
      {open && <p className="bubble" role="status"><strong>Little Devil hint</strong> (scripted)<br />{tip}</p>}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ask the Little Devil mentor">
        <Avatar src={MENTOR_IMG} name="Little Devil" />
      </button>
    </aside>
  );
}
