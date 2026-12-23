"use client";

import { useState } from "react";

const options = [
  { who: "Just me", plan: "Single", why: "One membership, the whole club." },
  { who: "Two of us", plan: "Couple", why: "Two people on one membership." },
  { who: "Family", plan: "Family", why: "Pools, courts and youth programs for everyone at home." },
  { who: "Student", plan: "Student", why: "A student rate. Ask what to bring when you call." },
  { who: "65+", plan: "Senior", why: "Silver&Fit or Renew Active may cover it. Ask us to check." },
  { who: "Military", plan: "Military", why: "A rate for those who serve. Ask us about eligibility." },
  { who: "My company", plan: "Corporate", why: "Ask us whether your employer has a plan." },
  { who: "Not sure yet", plan: "Month-to-Month", why: "Start now and keep your options open." },
] as const;

export function MembershipPicker({ children }: { children?: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const { plan, why } = options[index];

  return (
    <div className="picker">
      <fieldset>
        <legend>Who&rsquo;s joining?</legend>
        <div className="chips">
          {options.map((option, i) => (
            <label key={option.who} className="chip">
              <input type="radio" name="who" checked={i === index} onChange={() => setIndex(i)} />
              <span>{option.who}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="picker-result" aria-live="polite">
        <p className="picker-plan">{plan}</p>
        <p>{why}</p>
        {children}
      </div>
    </div>
  );
}
