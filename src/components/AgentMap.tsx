const AGENTS = [
  ['Money', 'Earned and spent'],
  ['Future', 'Bills and shortfalls'],
  ['Savings', 'Goals and slow weeks'],
  ['People', 'Borrowed and lent'],
  ['Records', 'What’s missing or old'],
];

/** How one question travels through FLOVA. The picked agents match the example question. */
export function AgentMap() {
  return (
    <ol className="agent-map">
      <li className="agent-question"><span>You ask</span><strong>“How much did I spend this week, and is my rent covered?”</strong></li>
      <li><strong>Router</strong><span>Works out which specialists the question needs</span></li>
      <li className="agent-group">
        <span>Specialist agents, two needed here</span>
        <ul>
          {AGENTS.map(([name, job], i) => (
            <li key={name} className={i < 2 ? 'picked' : undefined}><strong>{name}</strong><span>{job}</span></li>
          ))}
        </ul>
      </li>
      <li><strong>AI writer</strong><span>Turns their facts into one short answer, in your language</span></li>
      <li className="agent-check"><strong>Number checker</strong><span>Every number must match a fact, or the answer is dropped</span></li>
    </ol>
  );
}
