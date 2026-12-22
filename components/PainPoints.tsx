import { campaign } from "@/content/campaign";
import "@/styles/pain.css";

export default function PainPoints() {
  const { title, items } = campaign.pain;

  return (
    <section className="pain" id="pain">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
