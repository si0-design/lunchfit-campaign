import { campaign } from "@/content/campaign";
import "@/styles/plan.css";

export default function Schedule() {
  const { title, intro, phases, howTitle, howSteps } = campaign.schedule;

  return (
    <section className="plan">
      <h2>{title}</h2>
      <p>{intro}</p>
      <ol className="weeks">
        {phases.map((phase) => (
          <li key={phase.period} className={phase.highlight ? "you" : undefined}>
            <span>{phase.period}</span>
            <h3>{phase.title}</h3>
            <p>{phase.body}</p>
          </li>
        ))}
      </ol>
      <div className="join">
        <h3>{howTitle}</h3>
        <ol>
          {howSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
