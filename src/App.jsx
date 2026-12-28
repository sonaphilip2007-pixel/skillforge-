import { useEffect, useState } from 'react';
import { CUSTOMERS } from './data.js';
import Welcome from './components/Welcome.jsx';
import Dashboard from './components/Dashboard.jsx';
import Customers from './components/Customers.jsx';
import Conversation from './components/Conversation.jsx';
import Mentor from './components/Mentor.jsx';

const KEY = 'skillforge-v1';
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [id, setId] = useState(CUSTOMERS[0].id);
  const [progress, setProgress] = useState(load);
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch { /* storage unavailable */ } }, [progress]);
  useEffect(() => { window.scrollTo(0, 0); }, [screen]);
  const customer = CUSTOMERS.find((c) => c.id === id);
  const start = (next) => { setId(next); setScreen('chat'); };
  return (
    <>
      {screen !== 'welcome' && (
        <nav>
          <button onClick={() => setScreen('welcome')}>SkillForge</button>
          <button onClick={() => setScreen('dashboard')}>Dashboard</button>
          <button onClick={() => setScreen('customers')}>Customers</button>
        </nav>
      )}
      <main>
        {screen === 'welcome' && <Welcome go={setScreen} />}
        {screen === 'dashboard' && <Dashboard go={setScreen} progress={progress} />}
        {screen === 'customers' && <Customers start={start} />}
        {screen === 'chat' && <Conversation key={id} customer={customer} state={progress[id] || {}}
          save={(s) => setProgress((p) => ({ ...p, [id]: s }))}  go={setScreen} />}
      </main>
      <Mentor key={screen} screen={screen} asked={screen === 'chat' ? progress[id]?.topics || [] : []} />
    </>
  );
}
