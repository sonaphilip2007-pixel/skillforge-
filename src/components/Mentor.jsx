import { useEffect, useState } from 'react';
import { MENTOR_IMG } from '../data.js';
import { getMentorGuidance } from '../mentor.js';
import Avatar from './Avatar.jsx';

const OPTIONS = [
  ['requirements', 'Understand the customer’s requirements'],
  ['task', 'Explain my current task'],
  ['pricing', 'Help me think about pricing'],
  ['missing', 'Identify missing requirements'],
  ['feedback', 'Explain customer feedback'],
  ['custom', 'Ask my own question'],
];

export default function Mentor({ screen, customer, state }) {
  const [open, setOpen] = useState(false);
  const [questionMode, setQuestionMode] = useState(false);
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setResponse('');
    setQuestionMode(false);
    setQuestion('');
  }, [customer.id, state.topics?.length, state.picks?.length, state.price, state.result, state.done, screen]);

  async function ask(intent, customQuestion = '') {
    setBusy(true);
    setResponse('');
    try {
      const guidance = await getMentorGuidance({ intent, question: customQuestion, customer, state });
      setResponse(guidance);
    } catch {
      setResponse('I could not load a hint just now. Keep using the customer’s words to guide your next step.');
    } finally {
      setBusy(false);
    }
  }

  function submitQuestion(event) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    ask('custom', trimmed);
    setQuestion('');
    setQuestionMode(false);
  }

  return (
    <aside className="mentor">
      {open && (
        <section className="mentor-panel" id="mentor-panel" aria-label="Little Devil guidance">
          <header className="mentor-heading">
            <div>
              <strong>Little Devil</strong>
              <span>{customer.name} · {getStageLabel(screen, state)}</span>
            </div>
            <button type="button" className="mentor-close" onClick={() => setOpen(false)} aria-label="Close mentor panel">×</button>
          </header>
          <p className="mentor-disclaimer">Simulated mentor · no AI connected</p>
          <div className="mentor-options">
            {OPTIONS.map(([intent, label]) => (
              <button
                type="button"
                key={intent}
                disabled={busy}
                onClick={() => {
                  if (intent === 'custom') {
                    setQuestionMode(true);
                    setResponse('');
                  } else {
                    setQuestionMode(false);
                    ask(intent);
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {questionMode && (
            <form className="mentor-question" onSubmit={submitQuestion}>
              <label htmlFor="mentor-question">What are you wondering about?</label>
              <input
                id="mentor-question"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                maxLength={300}
                placeholder="Type a question..."
              />
              <button className="primary" type="submit" disabled={!question.trim() || busy}>Ask</button>
            </form>
          )}
          {busy && <p className="mentor-response" role="status">Thinking of a hint…</p>}
          {response && <p className="mentor-response" role="status">{response}</p>}
        </section>
      )}
      <button
        type="button"
        className="mentor-toggle"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mentor-panel"
        aria-label={open ? 'Close the Little Devil mentor' : 'Ask the Little Devil mentor'}
      >
        <Avatar src={MENTOR_IMG} name="Little Devil" />
      </button>
    </aside>
  );
}

function getStageLabel(screen, state) {
  if (state.done || state.result) return 'feedback & revision';
  if (state.price) return 'building the website';
  if ((state.topics || []).length >= 3 && (state.topics || []).includes('problem') && (state.topics || []).includes('budget'))
    return 'feature choices & pricing';
  if (screen === 'customers') return 'choosing a customer';
  return 'customer interview';
}
