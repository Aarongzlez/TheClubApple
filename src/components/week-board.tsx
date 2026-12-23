"use client";

import { useState } from "react";
import { days, fixturesOn, type Day } from "@/lib/week";

export function WeekBoard() {
  const [day, setDay] = useState<Day>("Mon");

  return (
    <div className="week">
      <fieldset>
        <legend className="sr-only">Day of the week</legend>
        <div className="chips chips-days">
          {days.map((option) => (
            <label key={option} className="chip">
              <input type="radio" name="day" checked={option === day} onChange={() => setDay(option)} />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <ul className="board" aria-live="polite">
        {fixturesOn(day).map((fixture) => (
          <li key={fixture.time + fixture.name}>
            <span className="board-time">{fixture.time}</span>
            <span className="board-name">{fixture.name}</span>
            <span className="board-detail">{fixture.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
