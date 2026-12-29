import { useState } from 'react';
import { ready, cost, negotiate } from '../game.js';
import { TOPICS } from '../data.js';

const EMPTY_SUBMISSION = {
  tool: 'HTML, CSS and JavaScript',
  otherTool: '',
  repository: '',
  website: '',
  decisions: '',
  presentation: '',
};

export default function Project({ customer: c, state: s, save }) {
  const [msg, setMsg] = useState('');
  const [selectedFiles, setSelectedFiles] = useState({ screenshots: [], project: [] });
  const picks = s.picks || [];
  const submission = { ...EMPTY_SUBMISSION, ...(s.submission || {}) };
  const site = s.practiceSite || { title: '', color: '#b81f3f', text: {} };

  if (!ready(s.topics)) return <p className="panel">Step 1 and 2: interview the customer. Find at least 3 requirements, including the problem and budget.</p>;

  if (s.done) return (
    <div className="panel">
      <h3>Project accepted</h3>
      <p>Simulated customer satisfaction: {s.result.score}%. {s.result.notes}</p>
      <p>Simulated payment received: ₹{s.price}</p>
      <p className="notice">This review is scripted. SkillForge cannot automatically inspect your website, screenshots, project files or ZIP contents.</p>
    </div>
  );

  const updateSubmission = (patch) => save({
    ...s,
    result: null,
    done: false,
    submission: { ...submission, ...patch },
  });
  const editPractice = (patch) => save({ ...s, practiceSite: { ...site, ...patch } });
  const chooseFiles = (type, files) => {
    setSelectedFiles((previous) => ({ ...previous, [type]: Array.from(files, (file) => file.name) }));
    if (s.result) save({ ...s, result: null, done: false });
  };
  const toggle = (i) => save({
    ...s,
    price: null,
    result: null,
    done: false,
    picks: picks.includes(i) ? picks.filter((x) => x !== i) : [...picks, i],
  });
  const why = s.why || '';

  function agree(e) {
    e.preventDefault();
    const price = Number(new FormData(e.target).get('price'));
    const problem = !picks.length ? 'Choose at least one feature.' : why.trim().length < 30 ? 'Explain your choices in at least 30 characters.' : negotiate(c, picks, price);
    setMsg(problem);
    if (!problem) save({ ...s, price, result: null, done: false });
  }

  function present() {
    const hasEvidence = Boolean(
      submission.repository.trim() ||
      submission.website.trim() ||
      selectedFiles.screenshots.length ||
      selectedFiles.project.length
    );
    if (!hasEvidence) return setMsg('Add a repository or live website link, or select a screenshot or project file as review evidence.');
    if (submission.decisions.trim().length < 30) return setMsg('Explain your design and development decisions in at least 30 characters.');
    if (submission.presentation.trim().length < 30) return setMsg('Write a presentation for the customer in at least 30 characters.');

    const result = reviewSubmission(c, s, submission, selectedFiles);
    setMsg('');
    save({ ...s, result, done: result.passed });
  }

  return (
    <div className="panel project-workflow">
      <h3>Step 3: recommend features</h3>
      {c.features.map(([name, price], i) => (
        <label className="pick" key={name}><input type="checkbox" checked={picks.includes(i)} onChange={() => toggle(i)} />{name} (₹{price})</label>
      ))}
      <label className="field-label" htmlFor="feature-reason">Why these features, and why not the others?</label>
      <textarea id="feature-reason" value={why} onChange={(e) => save({ ...s, why: e.target.value })} placeholder="Connect your recommendation to what the customer told you." />
      <h3>Step 4: negotiate</h3>
      <p>Selected work: ₹{cost(c, picks)}</p>
      <form onSubmit={agree}><input name="price" type="number" placeholder="Your quote in ₹" aria-label="Your quote in rupees" /><button className="primary">Offer price</button></form>

      {s.price && <>
        <p>“Agreed at ₹{s.price}.”</p>
        <section className="develop-stage">
          <h3>Step 5: Develop Your Website</h3>
          <p>Build an original website for this customer using the tools that fit the project. You can code it yourself, use an external development tool, or work with a team. Then share evidence and present your decisions.</p>
          <p className="notice"><b>Prototype limitation:</b> the customer review below is simulated. SkillForge cannot automatically inspect a live website, uploaded screenshot, project file or ZIP contents. File selections are local to this browser session and are not uploaded to a server. A public repository or live link is the best way to share your work in this prototype.</p>

          <details className="requirements">
            <summary>Review the customer’s original requirements</summary>
            <ul>{Object.entries(c.answers).map(([key, answer]) => <li key={key}><b>{TOPICS[key]}:</b> {answer}</li>)}</ul>
          </details>

          <label className="field-label" htmlFor="development-tool">What did you build it with?</label>
          <select id="development-tool" value={submission.tool} onChange={(e) => updateSubmission({ tool: e.target.value })}>
            <option>HTML, CSS and JavaScript</option>
            <option>React</option>
            <option>Another framework or library</option>
            <option>External website development tool</option>
          </select>
          {submission.tool !== 'HTML, CSS and JavaScript' && submission.tool !== 'React' && (
            <input className="full-input" value={submission.otherTool} onChange={(e) => updateSubmission({ otherTool: e.target.value })} placeholder="Name the tool, framework or library" aria-label="Other development tool" />
          )}

          <div className="submission-grid">
            <div>
              <label className="field-label" htmlFor="repo-link">GitHub repository link</label>
              <input id="repo-link" type="url" value={submission.repository} onChange={(e) => updateSubmission({ repository: e.target.value })} placeholder="https://github.com/..." />
            </div>
            <div>
              <label className="field-label" htmlFor="live-link">Live website link</label>
              <input id="live-link" type="url" value={submission.website} onChange={(e) => updateSubmission({ website: e.target.value })} placeholder="https://..." />
            </div>
          </div>

          <div className="submission-grid">
            <div>
              <label className="field-label" htmlFor="screenshots">Website screenshots</label>
              <input id="screenshots" type="file" accept="image/*" multiple onChange={(e) => chooseFiles('screenshots', e.target.files)} />
              <FileList files={selectedFiles.screenshots} empty="No screenshots selected yet." />
            </div>
            <div>
              <label className="field-label" htmlFor="project-files">Project files or ZIP</label>
              <input id="project-files" type="file" multiple onChange={(e) => chooseFiles('project', e.target.files)} />
              <FileList files={selectedFiles.project} empty="No project files selected yet." />
            </div>
          </div>

          <label className="field-label" htmlFor="design-decisions">Explain your design and development decisions</label>
          <textarea id="design-decisions" value={submission.decisions} onChange={(e) => updateSubmission({ decisions: e.target.value })} placeholder="How do your layout, content, accessibility, mobile design and technology choices serve this customer?" />
          <label className="field-label" htmlFor="customer-presentation">Present your finished website to the customer</label>
          <textarea id="customer-presentation" value={submission.presentation} onChange={(e) => updateSubmission({ presentation: e.target.value })} placeholder="Introduce the site, show how it addresses the customer's needs, and invite feedback." />

          <details className="practice-mode">
            <summary>Optional beginner practice mode: use the simple website builder</summary>
            <p>This small in-app builder is only for practice. Your main project submission should be the website you independently developed and shared above.</p>
            <label className="field-label" htmlFor="practice-title">Practice website headline</label>
            <input id="practice-title" className="full-input" value={site.title} onChange={(e) => editPractice({ title: e.target.value })} placeholder="Website headline" />
            <label className="pick">Practice theme colour <input type="color" value={site.color} onChange={(e) => editPractice({ color: e.target.value })} /></label>
            {picks.map((i) => <textarea key={i} value={site.text[i] || ''} onChange={(e) => editPractice({ text: { ...site.text, [i]: e.target.value } })} placeholder={`Practice content for: ${c.features[i][0]}`} aria-label={`Practice content for ${c.features[i][0]}`} />)}
            <PracticePreview c={c} picks={picks} site={site} />
          </details>

          <button type="button" className="primary" onClick={present}>Present website to customer</button>
          {s.result && <Review result={s.result} />}
          {msg && <p role="alert">{msg}</p>}
        </section>
      </>}
    </div>
  );
}

function reviewSubmission(c, state, submission, selectedFiles) {
  const topics = state.topics || [];
  const required = c.features.map((feature, index) => feature[2] ? index : null).filter((index) => index !== null);
  const covered = required.filter((index) => (state.picks || []).includes(index)).length;
  const extras = (state.picks || []).some((index) => !c.features[index][2]);
  const hasEvidence = Boolean(submission.repository.trim() || submission.website.trim() || selectedFiles.screenshots.length || selectedFiles.project.length);
  const decisions = submission.decisions.trim().length >= 30;
  const presentation = submission.presentation.trim().length >= 30;
  const score = Math.max(0, Math.min(100,
    Math.round(25 * topics.length / Object.keys(TOPICS).length) +
    Math.round(25 * covered / Math.max(required.length, 1)) -
    (extras ? 8 : 0) +
    (hasEvidence ? 20 : 0) +
    (decisions ? 15 : 0) +
    (presentation ? 15 : 0)
  ));
  const notes = [];
  if (topics.length < Object.keys(TOPICS).length) {
    const missing = Object.keys(TOPICS).filter((topic) => !topics.includes(topic)).map((topic) => TOPICS[topic].toLowerCase());
    notes.push(`Before the next review, clarify the ${missing.join(', ')} with me.`);
  }
  if (covered < required.length) notes.push('Please revise the site plan so it includes every feature that addresses my stated needs.');
  else notes.push('Your selected features align with the needs I described.');
  if (extras) notes.push('Reconsider the feature that does not solve my problem and focus effort on the essentials.');
  if (!hasEvidence) notes.push('I need a screenshot, project files, repository or live link to see what you made.');
  if (!decisions) notes.push('Explain why the design and technology choices fit my audience and goals.');
  if (!presentation) notes.push('Add a short walkthrough showing how the finished site helps my business or group.');
  if (notes.length === 0 || (covered === required.length && !extras)) {
    if (covered === required.length && !extras) notes.push('The approach is focused on my requirements; thank you for presenting it clearly.');
  }
  const passed = score >= 70 && topics.length === Object.keys(TOPICS).length && covered === required.length && !extras;
  return { score, passed, notes: notes.join(' ') };
}

function FileList({ files, empty }) {
  return files.length
    ? <ul className="file-list">{files.map((file, index) => <li key={`${file}-${index}`}>{file}</li>)}</ul>
    : <p className="file-empty">{empty}</p>;
}

function Review({ result }) {
  return (
    <section className={`customer-review ${result.passed ? 'accepted' : 'revision'}`} aria-live="polite">
      <h4>{result.passed ? 'Customer response: accepted' : 'Customer response: revision requested'} · {result.score}%</h4>
      <p>{result.notes}</p>
      {!result.passed && <p>Update your work and presentation, then present again. This is scripted feedback based on the information you entered; the site and files were not inspected.</p>}
    </section>
  );
}

function PracticePreview({ c, picks, site }) {
  return (
    <div className="preview" style={{ borderColor: site.color }}>
      <h2 style={{ color: site.color }}>{site.title || 'Your practice headline'}</h2>
      {picks.map((i) => <section key={i}><h4>{c.features[i][0]}</h4><p>{site.text[i]}</p></section>)}
    </div>
  );
}
