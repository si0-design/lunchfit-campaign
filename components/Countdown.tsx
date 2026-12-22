"use client";

import { useSyncExternalStore } from "react";
import { campaign } from "@/content/campaign";
import "@/styles/countdown.css";

const copy = campaign.countdown;
const END = Date.parse(copy.endsAt);

function subscribe(onTick: () => void) {
  const timer = window.setInterval(onTick, 250);
  return () => window.clearInterval(timer);
}

const secondsLeft = () => Math.max(0, Math.ceil((END - Date.now()) / 1000));

/** 마감까지 남은 초. 서버에서 미리 만든 화면에서는 null입니다. */
function useSecondsLeft() {
  return useSyncExternalStore<number | null>(subscribe, secondsLeft, () => null);
}

export default function Countdown() {
  const left = useSecondsLeft();

  if (left === 0) {
    return (
      <section className="countdown">
        <div>
          <h2>{copy.endedTitle}</h2>
          <p>{copy.endedBody}</p>
        </div>
      </section>
    );
  }

  const parts =
    left === null
      ? null
      : {
          days: Math.floor(left / 86400),
          hours: Math.floor(left / 3600) % 24,
          minutes: Math.floor(left / 60) % 60,
          seconds: left % 60,
        };

  return (
    <section className="countdown">
      <div>
        <h2>{copy.title}</h2>
        <p>{copy.deadline}</p>
      </div>
      <div className="clock" role="timer">
        {(["days", "hours", "minutes", "seconds"] as const).map((unit) => {
          const text = parts ? String(parts[unit]).padStart(unit === "days" ? 1 : 2, "0") : "--";
          return (
            <span className="unit" key={unit}>
              <span className="digits">
                {[...text].map((digit, index) => (
                  <span key={index}>{digit}</span>
                ))}
              </span>
              <span className="name">{copy.units[unit]}</span>
            </span>
          );
        })}
      </div>
    </section>
  );
}
