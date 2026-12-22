import Link from "next/link";
import { campaign } from "@/content/campaign";
import "@/styles/cta.css";

/** 메인 페이지 하단의 짧은 신청 안내. 실제 질문은 /apply에 있습니다. */
export default function SignupSection() {
  const { title, body } = campaign.signup;

  return (
    <section className="cta glow">
      <div className="panel">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <Link className="btn" href="/apply">
          {campaign.cta}
        </Link>
      </div>
    </section>
  );
}
