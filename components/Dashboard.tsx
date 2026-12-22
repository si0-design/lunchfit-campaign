import Link from "next/link";
import RefreshButton from "@/components/RefreshButton";
import { dashboardCopy as copy, questions } from "@/content/apply";
import { campaign } from "@/content/campaign";
import { formatDate, type SurveyResponse } from "@/lib/responses";

type Bar = { label: string; count: number };

const DAY = 86_400_000;
const seoulDay = (time: number) => new Date(time + 9 * 3_600_000).toISOString().slice(0, 10);

const optionsOf = (id: string) => {
  const question = questions.find((item) => item.id === id);
  if (question?.kind === "choice") return question.options;
  if (question?.kind === "multi") return [...question.options, question.noneOption];
  return [];
};

/** 선택지별 응답 수. 나중에 선택지 문구가 바뀌어도 예전 답은 따로 남겨 보여 줍니다. */
function count(options: string[], values: string[]): Bar[] {
  const labels = [...new Set([...options, ...values])];
  return labels.map((label) => ({ label, count: values.filter((value) => value === label).length }));
}

const byCount = (bars: Bar[]) => [...bars].sort((a, b) => b.count - a.count);

function topAnswer(bars: Bar[]) {
  const best = Math.max(...bars.map((bar) => bar.count));
  const top = bars.filter((bar) => bar.count === best);
  if (best === 0) return "없음";
  return top.length === 1 ? top[0].label : `${top[0].label} 외 ${top.length - 1}개 같음`;
}

/** 첫 신청일부터 오늘까지, 적어도 7일을 최대 14일까지 보여 줍니다. */
function perDay(responses: SurveyResponse[], now: number): Bar[] {
  const days = responses.map((response) => seoulDay(Date.parse(response.created_at)));
  const oldest = Math.min(...responses.map((response) => Date.parse(response.created_at)));
  const length = Math.min(14, Math.max(7, Math.floor((now - oldest) / DAY) + 2));
  return Array.from({ length }, (_, index) => {
    const day = seoulDay(now - (length - 1 - index) * DAY);
    return { label: day, count: days.filter((value) => value === day).length };
  });
}

export default function Dashboard({ responses }: { responses: SurveyResponse[] }) {
  // 요청마다 서버에서 새로 그리므로 현재 시각을 읽어도 됩니다.
  const now = new Date().getTime();
  const total = responses.length;
  const genres = byCount(
    count(
      optionsOf("genre"),
      responses.map((response) => response.genre),
    ),
  );
  const prices = count(
    optionsOf("price"),
    responses.map((response) => response.price),
  );
  const volumes = count(
    optionsOf("volume"),
    responses.map((response) => response.volume),
  );
  const pains = byCount(
    count(
      optionsOf("pains"),
      responses.flatMap((response) => response.pains),
    ),
  );
  const today = responses.filter(
    (response) => seoulDay(Date.parse(response.created_at)) === seoulDay(now),
  ).length;

  return (
    <>
      <header className="board-top">
        <Link href="/">{campaign.brand}</Link>
        <RefreshButton />
      </header>
      <h1>{copy.title}</h1>
      <p className="board-time">{`${formatDate(new Date(now).toISOString())} 기준`}</p>

      {total === 0 ? (
        <div className="board-empty">
          <h2>{copy.emptyTitle}</h2>
          <p>{copy.emptyBody}</p>
        </div>
      ) : (
        <>
          <dl className="figures">
            <div>
              <dt>전체 신청</dt>
              <dd>{total.toLocaleString("ko-KR")}명</dd>
            </div>
            <div>
              <dt>오늘 신청</dt>
              <dd>{today.toLocaleString("ko-KR")}명</dd>
            </div>
            <div>
              <dt>가장 많이 고르는 분야</dt>
              <dd className="words">{topAnswer(genres)}</dd>
            </div>
            <div>
              <dt>가장 많은 불편</dt>
              <dd className="words">{topAnswer(pains.filter((bar) => bar.label !== "없습니다"))}</dd>
            </div>
          </dl>

          <div className="charts">
            <DayChart bars={perDay(responses, now)} />
            <BarChart
              title="불편한 점"
              note="여러 개를 고를 수 있어 합이 100%를 넘을 수 있습니다."
              bars={pains}
              total={total}
            />
            <BarChart title="자주 고르는 분야" bars={genres} total={total} />
            <BarChart title="한 권 가격대" bars={prices} total={total} />
            <BarChart title="한 달 구매량" bars={volumes} total={total} />
          </div>

          <section className="list">
            <h2>전체 응답</h2>
            <div className="scroll" role="region" aria-label="전체 응답 표" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    {["신청 시각", "부서", "분야", "한 권 가격대", "한 달 구매량", "불편한 점", "이메일"].map(
                      (name) => (
                        <th key={name} scope="col">
                          {name}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {responses.map((response) => (
                    <tr key={response.id}>
                      <td>
                        <Link href={`/results?responseId=${response.id}`} prefetch={false}>
                          {formatDate(response.created_at)}
                        </Link>
                      </td>
                      <td>{response.team}</td>
                      <td>{response.genre}</td>
                      <td>{response.price}</td>
                      <td>{response.volume}</td>
                      <td className="wide">
                        {[...response.pains, response.pain_note].filter(Boolean).join(", ")}
                      </td>
                      <td>{response.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </>
  );
}

type BarChartProps = { title: string; note?: string; bars: Bar[]; total: number };

function BarChart({ title, note, bars, total }: BarChartProps) {
  const max = Math.max(1, ...bars.map((bar) => bar.count));

  return (
    <section className="chart">
      <h2>{title}</h2>
      {note && <p>{note}</p>}
      <ul className="bars">
        {bars.map((bar) => (
          <li key={bar.label}>
            <span className="bar-label">{bar.label}</span>
            <span className="bar-value">{`${bar.count}명 (${Math.round((bar.count / total) * 100)}%)`}</span>
            <span className="bar-track">
              <span style={{ width: `${(bar.count / max) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DayChart({ bars }: { bars: Bar[] }) {
  const max = Math.max(1, ...bars.map((bar) => bar.count));

  return (
    <section className="chart wide">
      <h2>날짜별 신청</h2>
      <p>{`최근 ${bars.length}일, 한국 시간 기준`}</p>
      <ol className="days">
        {bars.map((bar) => {
          const [, month, day] = bar.label.split("-").map(Number);
          return (
            <li key={bar.label}>
              <span className="day-value">{bar.count > 0 ? `${bar.count}명` : ""}</span>
              <span className="day-bar" style={{ height: `${(bar.count / max) * 140}px` }} />
              <time dateTime={bar.label}>{`${month}/${day}`}</time>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
