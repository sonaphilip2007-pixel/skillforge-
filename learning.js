export const LESSONS = [
  ['Understanding customers', 'Look for the problem behind the request. “I want a video” is a wish; “I lose orders” is a problem.'],
  ['Asking the right questions', 'Ask one thing at a time in plain words: problem, audience, content, budget, deadline.'],
  ['Selecting features', 'Keep a feature only if you can say which problem it solves.'],
  ['Pricing and negotiation', 'Cover the cost of your work and stay inside the budget. Explain what the price buys.'],
  ['Website development', 'Build for phones first. Use readable text, clear buttons and real content.'],
  ['Presenting your work', 'Show the problem, your solution and why. Admit what is unfinished and act on criticism.'],
];
const WHY = {
  problem: 'the problem decides what you should build.', audience: 'knowing the visitors shapes wording and layout.',
  content: 'you learn what can actually go on the site.', budget: 'it limits what you can recommend.', deadline: 'it tells you what must be ready first.',
};
export function coach(text, r, state) {
  const known = state.topics || [];
  if (r.topics) {
    const fresh = r.topics.filter((t) => !known.includes(t));
    if (!fresh.length) return '• You already had this answer. Next, ask about something still unticked.';
    const left = ![...known, ...fresh].includes('audience') && known.length + fresh.length >= 3;
    return `✓ Good question: ${WHY[fresh[0]]}${left ? ' You have not asked who the website is for yet.' : ''}`;
  }
  if (/\b(hi|hello|hey|thank|namaste)/i.test(text)) return '✓ Polite. Now ask about the problem you are solving.';
  if (/because|recommend|suggest|instead|skip|unnecessary/i.test(text))
    return /because|so that/i.test(text) ? '✓ You gave a reason. That helps a customer trust your advice.' : '✗ Add “because …” so the customer knows why.';
  return '✗ This did not uncover a requirement. Try one short question, such as “Who will visit the website?”';
}
export function featureNote(c, i) {
  const [name, , needed] = c.features[i];
  return needed ? `✓ ${name}: helps with their problem. In your explanation, say how.`
    : `✗ ${name}: the customer’s wish, but it does not solve their problem and uses budget. Untick it and explain why.`;
}
export function priceTip(error) {
  if (/limit/.test(error)) return 'Exceeding the budget loses the job. Remove a feature or lower your quote.';
  if (/below/.test(error)) return 'Undercharging leaves your work unpaid. Quote at least the cost shown.';
  return '';
}
export function skills(all) {
  const any = (f) => all.some(f);
  const good = (s) => s.price && s.features?.every((f) => f);
  return [
    any((s) => s.topics?.includes('problem')), any((s) => s.topics?.length === 5), any(good),
    any((s) => s.price), any((s) => s.sub?.shots?.length && (s.sub.link || s.sub.files?.length)), any((s) => s.done),
  ];
}
export function suggestions(all) {
  const played = all.filter((s) => s.messages?.length);
  if (!played.length) return ['Start with any customer and ask what problem they have.'];
  const out = [];
  if (played.some((s) => !s.topics?.includes('audience'))) out.push('Ask who the website is for.');
  if (played.some((s) => (s.topics?.length || 0) < 5)) out.push('Uncover all five requirements before recommending.');
  if (all.some((s) => s.features?.includes(0))) out.push('Remove features that do not solve the problem.');
  if (all.some((s) => s.result && !s.done)) out.push('Act on the customer’s feedback and present your revision.');
  return out.length ? out : ['Good work. Try a customer you have not completed.'];
}
