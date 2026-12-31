const items = [
  'Hybrid RAG',
  'Confidence gates',
  'Multi-agent workflows',
  'Self-healing scrapers',
  'Evaluation',
  'Observability',
  'Ship in vertical slices',
];

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div className="ticker-group" key={copy}>
            {items.map((item) => (
              <span className="ticker-item" key={item}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
