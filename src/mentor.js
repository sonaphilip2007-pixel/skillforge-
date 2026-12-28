import { TOPICS } from './data.js';
import { cost, ready } from './game.js';

const TOPIC_PROMPTS = {
  problem: 'What is frustrating them or what would they like to change?',
  audience: 'Who needs to use the site, and what would make it useful for them?',
  content: 'What information or material do they already have, and what is still needed?',
  budget: 'What can they afford, and what would make the cost feel worthwhile?',
  deadline: 'When do they need it, and what must be ready by then?',
};

function getStage(state) {
  if (state.done || state.result) return 'feedback';
  if (state.price) return 'building';
  if (ready(state.topics || [])) return 'recommendation';
  return 'interview';
}

function stageHint(state) {
  switch (getStage(state)) {
    case 'feedback':
      return state.result?.notes
        ? `Read the customer’s note again: “${state.result.notes}” Which choice in your project could explain that reaction?`
        : 'Compare the customer’s reaction with the needs you heard. What would you revise first?';
    case 'building':
      return 'Turn each selected feature into clear, useful content. What should the customer’s visitor understand or do on each part of the site?';
    case 'recommendation':
      return 'Choose only features that solve a need you heard. What evidence from the conversation supports each choice?';
    default:
      return 'You are still learning about the customer. Ask about the problem and budget before deciding what to build.';
  }
}

function requirementsHint(customer, state) {
  const known = (state.topics || []).filter((topic) => TOPICS[topic]);
  const unknown = Object.keys(TOPICS).filter((topic) => !known.includes(topic));
  if (!known.length) {
    return `${customer.name} is a ${customer.role.toLowerCase()}. Before discussing features, what could you ask to uncover the problem they want solved?`;
  }
  const found = known.map((topic) => TOPICS[topic].toLowerCase()).join(', ');
  if (unknown.length) {
    const next = unknown[0];
    return `You have uncovered ${found}. One useful area is still open: ${TOPICS[next].toLowerCase()}. Try asking: “${TOPIC_PROMPTS[next]}” What might that answer change about your plan?`;
  }
  return `You have explored ${found}. Look for the need behind the customer’s first feature request. Which detail should guide your recommendation most?`;
}

function pricingHint(customer, state) {
  const picks = state.picks || [];
  const selectedCost = cost(customer, picks);
  const budgetKnown = (state.topics || []).includes('budget');
  if (!picks.length) {
    return 'Start by choosing the features that address a real need. Then compare the cost of that set with the customer’s budget and decide what trade-off is fair.';
  }
  const budget = budgetKnown
    ? ` Their stated budget is ₹${customer.budget}.`
    : ' You have not confirmed their budget yet, so ask before settling on a quote.';
  return `Your selected features add up to ₹${selectedCost}.${budget} Does each item earn its place, and what room is left for your own effort?`;
}

function missingHint(customer, state) {
  const topics = state.topics || [];
  const uncovered = Object.keys(TOPICS).filter((topic) => !topics.includes(topic));
  if (!ready(topics)) {
    if (!uncovered.length) return 'You have covered the main interview topics. Connect what you heard to the features you plan to recommend.';
    return `Before moving on, check the conversation for: ${uncovered.map((topic) => TOPICS[topic].toLowerCase()).join(', ')}. Which one would most change your choices for ${customer.name}?`;
  }
  const picks = state.picks || [];
  const selectedNeeds = picks.filter((index) => customer.features[index]?.[2]).length;
  const totalNeeds = customer.features.filter((feature) => feature[2]).length;
  if (selectedNeeds < totalNeeds) {
    return `Your current selection may leave part of ${customer.name}’s problem unsolved. Revisit what they said and compare it with each unchecked feature—what would be hard to do without?`;
  }
  return 'Check every need the customer described against your selected features and draft. Is there a request with no clear answer yet?';
}

function feedbackHint(state) {
  if (!state.result) {
    return 'There is no customer feedback yet. Present your draft first; then use their reaction to decide what to improve instead of guessing.';
  }
  const notes = state.result.notes || 'The customer has responded to your project.';
  return `The customer said: “${notes}” Treat that as a clue, not a verdict. Which requirement or feature choice should you inspect before revising?`;
}

function customHint(question, customer, state) {
  const q = question.toLowerCase();
  if (/feedback|review|result|score|customer said/.test(q)) return feedbackHint(state);
  if (/price|pricing|cost|budget|charge|quote|money/.test(q)) return pricingHint(customer, state);
  if (/missing|forgot|left out|requirement|need/.test(q)) return missingHint(customer, state);
  if (/task|next|step|do now|start/.test(q)) return `For ${customer.name}, ${stageHint(state)}`;
  return `Let’s think it through for ${customer.name}. ${stageHint(state)} What clue from the customer supports your current idea, and what are you still unsure about?`;
}

function simulateMentorGuidance({ intent, question, customer, state }) {
  switch (intent) {
    case 'requirements':
      return requirementsHint(customer, state);
    case 'task':
      return stageHint(state);
    case 'pricing':
      return pricingHint(customer, state);
    case 'missing':
      return missingHint(customer, state);
    case 'feedback':
      return feedbackHint(state);
    case 'custom':
      return customHint(question, customer, state);
    default:
      return 'Pick one part of your project to think through. What did the customer say that can help you decide?';
  }
}

export async function getMentorGuidance(context) {
  // Keep provider credentials and model calls on a same-origin backend when replacing this prototype.
  return simulateMentorGuidance(context);
}
