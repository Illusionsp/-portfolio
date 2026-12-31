import { stats } from '../data/portfolio';
import Reveal from './Reveal';

export default function ProofBar() {
  return (
    <section className="proof-bar" aria-label="GitHub at a glance">
      <div className="wrap">
        <Reveal className="proof-grid">
          {stats.map((stat, index) => (
            <div className="proof-stat" key={stat.label}>
              <span className="proof-index mono" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="proof-value">{stat.value}</div>
              <div className="proof-text">
                <strong>{stat.label}</strong>
                <span>{stat.note}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
